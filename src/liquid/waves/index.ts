import type { WaveKind } from './core';
import { crown } from './crown';
import { drops } from './drops';
import { flood } from './flood';
import { pour } from './pour';
import { sweep } from './sweep';
import { tide } from './tide';

/** Every wave that comes with the kit. Pass a `WaveKind` of your own to `LiquidWave` for more. */
export const LIQUID_WAVES = { tide, pour, sweep, crown, drops, flood } as const satisfies Record<string, WaveKind>;
export type LiquidWaveName = keyof typeof LIQUID_WAVES;
