import { describe, expect, it } from 'vitest';
import { pilotPlacedMessages } from '../../src/main/pilotMarks';
import { DEFAULT_SETTINGS } from '../../src/shared/settings';

const displays = [
  { id: 0, scale: 1, phys: { x: 0, y: 0, width: 1920, height: 1080 }, dip: { x: 0, y: 0, width: 1920, height: 1080 } },
  { id: 1, scale: 2, phys: { x: -2560, y: 0, width: 2560, height: 1440 }, dip: { x: -1280, y: 0, width: 1280, height: 720 } },
];

describe('pilotPlacedMessages', () => {
  it('completes a local ping across a mixed DPI seam without repeating its sound or clearing its kept copy', () => {
    expect(pilotPlacedMessages({ displayId: 1, kind: 'ping', reference: 'danger', x: 1275, y: 100 },
      displays, { ...DEFAULT_SETTINGS, keepLastPing: true })).toEqual([
      { displayId: 0, channel: 'ping:spawn', payload: { id: 'danger', x: -10, y: 200, scale: 2, silent: true, keep: true } },
    ]);
  });

  it('copies in the opposite direction and retires the old kept ping after moving away from the seam', () => {
    expect(pilotPlacedMessages({ displayId: 0, kind: 'ping', reference: 'danger', x: 10, y: 200 },
      displays, DEFAULT_SETTINGS)).toMatchObject([
      { displayId: 1, channel: 'ping:spawn', payload: { x: 1285, y: 100, scale: 0.5, silent: true } },
    ]);
    expect(pilotPlacedMessages({ displayId: 0, kind: 'ping', reference: 'danger', x: 500, y: 200 },
      displays, DEFAULT_SETTINGS)).toEqual([{ displayId: 1, channel: 'ping:unkeep', payload: null }]);
  });

  it('preserves the owner of an emote copy and clears it when the next emote stays on one display', () => {
    expect(pilotPlacedMessages({ displayId: 0, kind: 'emote', reference: DEFAULT_SETTINGS.clickEmoteId, x: 10, y: 200 },
      displays, DEFAULT_SETTINGS)).toMatchObject([
      { displayId: 1, channel: 'emote:spawn', payload: { owner: 'self', silent: true, scale: 0.5 } },
    ]);
    expect(pilotPlacedMessages({ displayId: 0, kind: 'emote', reference: DEFAULT_SETTINGS.clickEmoteId, x: 500, y: 200 },
      displays, DEFAULT_SETTINGS)).toEqual([{ displayId: 1, channel: 'emote:clear', payload: { owner: 'self' } }]);
  });

  it('rejects invalid placement reports', () => {
    for (const report of [null, {}, { displayId: 9, kind: 'ping', reference: 'danger', x: 0, y: 0 },
      { displayId: 0, kind: 'ping', reference: 'invalid', x: 0, y: 0 },
      { displayId: 0, kind: 'ping', reference: 'danger', x: Infinity, y: 0 }]) {
      expect(pilotPlacedMessages(report, displays, DEFAULT_SETTINGS)).toEqual([]);
    }
  });
});
