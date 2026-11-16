import { BoatSpeed } from './BoatSpeed.ts';
import { WindSpeed } from './WindSpeed.ts';

export type WindSpeedMultiplier = Record<BoatSpeed, Record<WindSpeed, number>>;
