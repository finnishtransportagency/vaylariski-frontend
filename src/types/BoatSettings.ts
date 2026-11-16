import { BoatManeuverabilityCoefficient } from './BoatManeuverabilityCoefficient.ts';
import { BoatSpeed } from './BoatSpeed.ts';
import { BoatTurningRadiusCoefficient } from './BoatTurningRadiusCoefficient.ts';

export type BoatSettings = {
  readonly length: number;
  readonly beam: number;
  readonly draft: number;
  readonly speed: BoatSpeed;
  readonly maneuverability_coefficient: BoatManeuverabilityCoefficient;
  readonly turning_radius_coefficient: BoatTurningRadiusCoefficient;
};
