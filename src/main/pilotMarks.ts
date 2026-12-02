import type { DisplayMap, LocalPoint } from './coords';
import { edgeCopies, emoteExtent, pingExtent } from './edgeCopies';
import type { PilotMessage } from './pilotInput';
import type { OverlayEvents } from '../shared/ipc';
import { desktopPilotArt } from '../shared/desktopPilot';
import { isEmoteRefShape } from '../shared/emotes';
import { isPingId } from '../shared/pings';
import { emoteSizeFor, type Settings } from '../shared/settings';

/** Draws the parts of a mark that reach neighbouring overlays without repeating its sound. */
export function pilotMarkCopies(
  displayId: number, mark: { channel: 'ping:spawn'; payload: OverlayEvents['ping:spawn'] }
    | { channel: 'emote:spawn'; payload: OverlayEvents['emote:spawn'] },
  displays: readonly DisplayMap[], settings: Settings,
): PilotMessage[] {
  const extent = mark.channel === 'ping:spawn' ? pingExtent(settings.pingSizePx)
    : emoteExtent(emoteSizeFor(mark.payload.art, settings));
  return edgeCopies({ displayId, x: mark.payload.x, y: mark.payload.y }, extent, displays).map((copy) => ({
    displayId: copy.displayId, channel: mark.channel,
    payload: { ...mark.payload, x: copy.x, y: copy.y, scale: copy.scale, silent: true },
  }));
}

/** A reported local placement already exists on its home overlay; copy it and retire earlier marks elsewhere. */
export function pilotPlacedMessages(raw: unknown, displays: readonly DisplayMap[], settings: Settings): PilotMessage[] {
  if (typeof raw !== 'object' || raw === null) return [];
  const value = raw as Record<string, unknown>;
  if (typeof value.displayId !== 'number' || !displays.some((d) => d.id === value.displayId)
    || typeof value.x !== 'number' || !Number.isFinite(value.x)
    || typeof value.y !== 'number' || !Number.isFinite(value.y)) return [];
  const at: LocalPoint = { displayId: value.displayId, x: value.x, y: value.y };
  let copies: PilotMessage[];
  if (value.kind === 'ping' && isPingId(value.reference)) {
    copies = pilotMarkCopies(at.displayId, { channel: 'ping:spawn',
      payload: { x: at.x, y: at.y, id: value.reference, keep: settings.keepLastPing } }, displays, settings);
  } else if (value.kind === 'emote' && isEmoteRefShape(value.reference)) {
    copies = pilotMarkCopies(at.displayId, { channel: 'emote:spawn',
      payload: { x: at.x, y: at.y, owner: 'self', art: desktopPilotArt(settings, value.reference) } }, displays, settings);
  } else return [];

  const occupied = new Set([at.displayId, ...copies.map((copy) => copy.displayId)]);
  return [
    ...displays.filter((d) => !occupied.has(d.id)).map((d): PilotMessage => value.kind === 'ping'
      ? { displayId: d.id, channel: 'ping:unkeep', payload: null }
      : { displayId: d.id, channel: 'emote:clear', payload: { owner: 'self' } }),
    ...copies,
  ];
}
