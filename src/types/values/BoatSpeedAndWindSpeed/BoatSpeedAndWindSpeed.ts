import { BoatSpeed } from '../BoatSpeed/BoatSpeed.ts';
import { WindSpeed } from '../WindSpeed/WindSpeed.ts';

export type BoatSpeedAndWindSpeed = Record<
  BoatSpeed,
  Record<WindSpeed, number>
>;
