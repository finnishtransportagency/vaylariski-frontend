import { BoatSpeedAndChannelEdge } from '../../values/BoatSpeedAndChannelEdge/BoatSpeedAndChannelEdge.ts';
import { BoatSpeedAndWindSpeed } from '../../values/BoatSpeedAndWindSpeed/BoatSpeedAndWindSpeed.ts';
import { ChannelTypeAndChannelDepth } from '../../values/ChannelTypeAndChannelDepth/ChannelTypeAndChannelDepth.ts';
import { WeightFactors } from '../WeightFactors/WeightFactors.ts';

export type MultiplierSettings = {
  readonly [MultiplierSettingField.weight_factors]: WeightFactors;
  readonly [MultiplierSettingField.channel_edge]: BoatSpeedAndChannelEdge;
  readonly [MultiplierSettingField.channel_depth]: ChannelTypeAndChannelDepth;
  readonly [MultiplierSettingField.wind_speed]: BoatSpeedAndWindSpeed;
};

export enum MultiplierSettingField {
  weight_factors = 'weight_factors',
  channel_edge = 'channel_edge',
  channel_depth = 'channel_depth',
  wind_speed = 'wind_speed',
}
