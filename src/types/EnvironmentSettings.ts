import { CrossCurrent } from './CrossCurrent.ts';
import { LongitudinalCurrent } from './LongitudinalCurrent.ts';
import { WaveHeight } from './WaveHeight.ts';
import { WindSpeed } from './WindSpeed.ts';

export type EnvironmentSettings = {
  readonly wind_speed: WindSpeed;
  readonly cross_current: CrossCurrent;
  readonly longitudinal_current: LongitudinalCurrent;
  readonly wave_height: WaveHeight;
};
