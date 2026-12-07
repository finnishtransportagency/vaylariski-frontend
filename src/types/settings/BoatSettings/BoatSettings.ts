import { BoatManeuverabilityCoefficient } from '../../values/BoatManeuverabilityCoefficient/BoatManeuverabilityCoefficient.ts';
import { BoatSpeed } from '../../values/BoatSpeed/BoatSpeed.ts';
import { BoatTurningRadiusCoefficient } from '../../values/BoatTurningRadiusCoefficient/BoatTurningRadiusCoefficient.ts';

export type BoatSettings = {
  readonly [BoatSettingsField.length]: number;
  readonly [BoatSettingsField.beam]: number;
  readonly [BoatSettingsField.draft]: number;
  readonly [BoatSettingsField.speed]: BoatSpeed;
  readonly [BoatSettingsField.maneuverability_coefficient]: BoatManeuverabilityCoefficient;
  readonly [BoatSettingsField.turning_radius_coefficient]: BoatTurningRadiusCoefficient;
};

export enum BoatSettingsField {
  length = 'length',
  beam = 'beam',
  draft = 'draft',
  speed = 'speed',
  maneuverability_coefficient = 'maneuverability_coefficient',
  turning_radius_coefficient = 'turning_radius_coefficient',
}
