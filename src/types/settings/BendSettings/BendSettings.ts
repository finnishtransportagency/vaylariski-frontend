import { BendLimits } from '../BendLimits/BendLimits.ts';
import { BendMultipliers } from '../BendMultipliers/BendMultipliers.ts';

export type BendSettings = {
  readonly [BendSettingsField.bend_angle]: BendMultipliers;
  readonly [BendSettingsField.bend_angle_limits]: BendLimits;
  readonly [BendSettingsField.bend_radius]: BendMultipliers;
  readonly [BendSettingsField.bend_radius_limits]: BendLimits;
  readonly [BendSettingsField.S_bend]: BendMultipliers;
  readonly [BendSettingsField.U_bend]: BendMultipliers;
};

export enum BendSettingsField {
  bend_angle = 'bend_angle',
  bend_angle_limits = 'bend_angle_limits',
  bend_radius = 'bend_radius',
  bend_radius_limits = 'bend_radius_limits',
  S_bend = 'S_bend',
  U_bend = 'U_bend',
}
