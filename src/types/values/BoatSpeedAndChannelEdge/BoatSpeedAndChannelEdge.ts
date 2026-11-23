import { BoatSpeed } from '../BoatSpeed/BoatSpeed.ts';
import { ChannelEdge } from '../ChannelEdge/ChannelEdge.ts';

export type BoatSpeedAndChannelEdge = Record<
  BoatSpeed,
  Record<ChannelEdge, number>
>;
