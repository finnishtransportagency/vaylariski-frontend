import { CalculationInterval } from '../../values/CalculationInterval/CalculationInterval.ts';
import { BendSettings } from '../BendSettings/BendSettings.tsx';
import { BoatSettings } from '../BoatSettings/BoatSettings.tsx';
import { ChannelSettings } from '../ChannelSettings/ChannelSettings.tsx';
import { EnvironmentSettings } from '../EnvironmentSettings/EnvironmentSettings.tsx';
import { MultiplierSettings } from '../MultiplierSettings/MultiplierSettings.tsx';

export type RiskSettings = {
  readonly [RiskSettingsField.boat]: BoatSettings;
  readonly [RiskSettingsField.channel]: ChannelSettings;
  readonly [RiskSettingsField.environment]: EnvironmentSettings;
  readonly [RiskSettingsField.multipliers]: MultiplierSettings;
  readonly [RiskSettingsField.bend]: BendSettings;
  readonly [RiskSettingsField.useChannelMinimumWidth]: boolean;
  readonly [RiskSettingsField.calculationInterval]: CalculationInterval;
};

export enum RiskSettingsField {
  boat = 'boat',
  channel = 'channel',
  environment = 'environment',
  multipliers = 'multipliers',
  bend = 'bend',
  useChannelMinimumWidth = 'useChannelMinimumWidth',
  calculationInterval = 'calculationInterval',
}
