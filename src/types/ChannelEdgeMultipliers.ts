import { BoatSpeed } from './BoatSpeed.ts';
import { ChannelEdge } from './ChannelEdge.ts';

export type ChannelEdgeMultipliers = Record<
  BoatSpeed,
  Record<ChannelEdge, number>
>;
