import { CrossCurrent } from '../../values/CrossCurrent/CrossCurrent.ts';
import { LongitudinalCurrent } from '../../values/LongitudinalCurrent/LongitudinalCurrent.ts';
import { WaveHeight } from '../../values/WaveHeight/WaveHeight.ts';
import { WindSpeed } from '../../values/WindSpeed/WindSpeed.ts';

export type EnvironmentSettings = {
  readonly [EnvironmentSettingsField.wind_speed]: WindSpeed;
  readonly [EnvironmentSettingsField.cross_current]: CrossCurrent;
  readonly [EnvironmentSettingsField.longitudinal_current]: LongitudinalCurrent;
  readonly [EnvironmentSettingsField.wave_height]: WaveHeight;
};

export enum EnvironmentSettingsField {
  wind_speed = 'wind_speed',
  cross_current = 'cross_current',
  longitudinal_current = 'longitudinal_current',
  wave_height = 'wave_height',
}
