import { ChannelDepthMultipliers } from './ChannelDepthMultipliers.ts';
import { ChannelEdgeMultipliers } from './ChannelEdgeMultipliers.ts';
import { WeightFactors } from './WeightFactors.ts';
import { WindSpeedMultiplier } from './WindSpeedMultiplier.ts';

export type MultiplierSettings = {
  readonly weight_factors: WeightFactors;
  readonly channel_edge: ChannelEdgeMultipliers;
  readonly channel_depth: ChannelDepthMultipliers;
  readonly wind_speed: WindSpeedMultiplier;
};
