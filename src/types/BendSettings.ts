import { BendLimits } from './BendLimits.ts';
import { BendMultipliers } from './BendMultipliers.ts';

export type BendSettings = {
  readonly bend_angle: BendMultipliers;
  readonly bend_angle_limits: BendLimits;
  readonly bend_radius: BendMultipliers;
  readonly bend_radius_limits: BendLimits;
  readonly S_bend: BendMultipliers;
  readonly U_bend: BendMultipliers;
};
