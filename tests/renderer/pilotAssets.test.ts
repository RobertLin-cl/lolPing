import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import config from '../../tools/desktop-pilot.config';

describe('desktop pilot emote assets', () => {
  it('uses WebView2 URLs for both overlay imports and relative imports in shared placement helpers', () => {
    const plugin = config.plugins?.find((entry) => entry && typeof entry === 'object'
      && 'name' in entry && entry.name === 'desktop-pilot-entry');
    if (!plugin || typeof plugin !== 'object' || !('resolveId' in plugin)
      || typeof plugin.resolveId !== 'function') throw new Error('Missing desktop pilot resolver');
    for (const [source, importer] of [
      ['../../shared/emotes', 'src/renderer/overlay/main.ts'],
      ['./emotes', 'src/shared/desktopPilot.ts'],
    ]) {
      expect(Reflect.apply(plugin.resolveId, {}, [source, resolve(importer)]))
        .toBe(resolve('src/renderer/shared/pilotEmotes.ts'));
    }
    expect(Reflect.apply(plugin.resolveId, {}, ['../../shared/emotes', resolve('src/renderer/shared/pilotEmotes.ts')]))
      .toBeUndefined();
  });
});
