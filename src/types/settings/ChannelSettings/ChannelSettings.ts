import { WayareaOption } from '../../results/WayareaOption/WayareaOption.ts';
import { ChannelAids } from '../../values/ChannelAids/ChannelAids.ts';
import { ChannelBottom } from '../../values/ChannelBottom/ChannelBottom.ts';
import { ChannelEdge } from '../../values/ChannelEdge/ChannelEdge.ts';
import { ChannelLanes } from '../../values/ChannelLanes/ChannelLanes.ts';
import { ChannelLightPollution } from '../../values/ChannelLightPollution/ChannelLightPollution.ts';
import { ChannelTrafficComplexity } from '../../values/ChannelTrafficComplexity/ChannelTrafficComplexity.ts';
import { ChannelTrafficVolume } from '../../values/ChannelTrafficVolume/ChannelTrafficVolume.ts';
import { ChannelType } from '../../values/ChannelType/ChannelType.ts';

export type ChannelSettings = {
  readonly [ChannelSettingsField.selected_channel]?: WayareaOption;
  readonly [ChannelSettingsField.number_of_lanes]: ChannelLanes;
  readonly [ChannelSettingsField.type]: ChannelType;
  readonly [ChannelSettingsField.bottom_surface]: ChannelBottom;
  readonly [ChannelSettingsField.channel_edge]: ChannelEdge;
  readonly [ChannelSettingsField.aids_to_navigation]: ChannelAids;
  readonly [ChannelSettingsField.visibility]: number;
  readonly [ChannelSettingsField.light_pollution]: ChannelLightPollution;
  readonly [ChannelSettingsField.traffic_volume]: ChannelTrafficVolume;
  readonly [ChannelSettingsField.traffic_complexity]: ChannelTrafficComplexity;
};

export enum ChannelSettingsField {
  selected_channel = 'selected_channel',
  number_of_lanes = 'number_of_lanes',
  type = 'type',
  bottom_surface = 'bottom_surface',
  channel_edge = 'channel_edge',
  aids_to_navigation = 'aids_to_navigation',
  visibility = 'visibility',
  light_pollution = 'light_pollution',
  traffic_volume = 'traffic_volume',
  traffic_complexity = 'traffic_complexity',
}
