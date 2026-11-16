import { ChannelAids } from './ChannelAids.ts';
import { ChannelBottom } from './ChannelBottom.ts';
import { ChannelEdge } from './ChannelEdge.ts';
import { ChannelLanes } from './ChannelLanes.ts';
import { ChannelLightPollution } from './ChannelLightPollution.ts';
import { ChannelTrafficComplexity } from './ChannelTrafficComplexity.ts';
import { ChannelTrafficVolume } from './ChannelTrafficVolume.ts';
import { ChannelType } from './ChannelType.ts';
import { Wayarea } from './Wayarea.ts';

export type ChannelSettings = {
  readonly selected_channel?: Wayarea;
  readonly number_of_lanes: ChannelLanes;
  readonly type: ChannelType;
  readonly bottom_surface: ChannelBottom;
  readonly channel_edge: ChannelEdge;
  readonly aids_to_navigation: ChannelAids;
  readonly visibility: number;
  readonly light_pollution: ChannelLightPollution;
  readonly traffic_volume: ChannelTrafficVolume;
  readonly traffic_complexity: ChannelTrafficComplexity;
};
