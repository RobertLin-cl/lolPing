import { displayAtPhysical, type DisplayMap } from './coords';
import type { OverlayChannel, OverlayEvents } from '../shared/ipc';
import type { HelperEvent } from '../shared/protocol';
import { DEFAULT_SETTINGS, type Settings } from '../shared/settings';
import { desktopPilotArt } from '../shared/desktopPilot';
import { edgeCopies, type EdgeCopy } from './edgeCopies';

export interface PilotMessage {
  displayId: number;
  channel: OverlayChannel;
  payload: OverlayEvents[OverlayChannel];
}

/** Routes physical helper coordinates without depending on either desktop runtime. */
export class PilotInput {
  private wheelDisplay: number | null = null;
  private wheelCopies: EdgeCopy[] = [];

  constructor(private readonly displays: readonly DisplayMap[], private readonly settings: () => Settings = () => DEFAULT_SETTINGS) {}

  handle(event: HelperEvent): PilotMessage[] {
    if (event.type === 'cancel' || (event.type === 'toggled' && !event.enabled)) {
      this.wheelDisplay = null;
      this.wheelCopies = [];
      return this.displays.flatMap((d) => [
        { displayId: d.id, channel: 'wheel:cancel' as const, payload: null },
        { displayId: d.id, channel: 'ping:unkeep' as const, payload: null },
        { displayId: d.id, channel: 'emote:clear' as const, payload: { owner: 'self' } },
      ]);
    }
    if (event.type !== 'wheelOpen' && event.type !== 'wheelMove' && event.type !== 'wheelRelease' && event.type !== 'click') return [];
    if (event.wheel === 'ask') return [];
    if (event.type === 'click') {
      const d = displayAtPhysical(event.x, event.y, this.displays);
      if (!d) return [];
      const s = this.settings();
      const at = { x: (event.x - d.phys.x) / d.scale, y: (event.y - d.phys.y) / d.scale };
      return [event.wheel === 'emote'
        ? { displayId: d.id, channel: 'emote:spawn', payload: { ...at, owner: 'self', art: desktopPilotArt(s, s.clickEmoteId) } }
        : { displayId: d.id, channel: 'ping:spawn', payload: { ...at, id: s.clickPingId, keep: s.keepLastPing } }];
    }
    if (event.type === 'wheelOpen') {
      this.wheelDisplay = displayAtPhysical(event.x, event.y, this.displays)?.id ?? null;
      const home = this.displays.find((d) => d.id === this.wheelDisplay);
      const radius = this.settings().wheelSizePx / 2;
      this.wheelCopies = home ? edgeCopies({ displayId: home.id,
        x: (event.x - home.phys.x) / home.scale, y: (event.y - home.phys.y) / home.scale },
      { side: radius, up: radius, down: radius }, this.displays) : [];
    }
    const d = this.displays.find((display) => display.id === this.wheelDisplay);
    if (!d) return [];
    const channel = event.type === 'wheelOpen' ? 'wheel:open'
      : event.type === 'wheelMove' ? 'wheel:move' : 'wheel:release';
    const message: PilotMessage = {
      displayId: d.id, channel,
      payload: { x: (event.x - d.phys.x) / d.scale, y: (event.y - d.phys.y) / d.scale, wheel: event.wheel },
    };
    const copies = this.wheelCopies.flatMap((copy): PilotMessage[] => {
      const target = this.displays.find((display) => display.id === copy.displayId);
      if (!target) return [];
      return [{ displayId: target.id, channel, payload: {
        x: (event.x - target.phys.x) / target.scale, y: (event.y - target.phys.y) / target.scale,
        wheel: event.wheel, silent: true, ...(event.type === 'wheelOpen' ? { scale: copy.scale } : {}),
      } }];
    });
    if (event.type === 'wheelRelease') {
      this.wheelDisplay = null;
      this.wheelCopies = [];
    }
    return [message, ...copies];
  }
}
