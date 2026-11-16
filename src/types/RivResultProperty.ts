import { FilteredColumnData } from '../components/CustomFilteredTable/CustomFilteredTable.tsx';

export enum RivResultProperty {
  point_index = 'point_index',
  GDO_GID = 'GDO_GID',
  VAYLAT = 'VAYLAT',
  RISK_INDEX_SUM = 'RISK_INDEX_SUM',
  RIV_1_channel = 'RIV_1_channel',
  RIV_2_bend = 'RIV_2_bend',
  RIV_3_s_bend = 'RIV_3_s_bend',
  RIV_3_u_bend = 'RIV_3_u_bend',
  RIV_4_traffic_complexity = 'RIV_4_traffic_complexity',
  RIV_5_reduced_visibility = 'RIV_5_reduced_visibility',
  RIV_6_light_pollution = 'RIV_6_light_pollution',
  PF_1_channel = 'PF_1_channel',
  PF_2_bend = 'PF_2_bend',
  PF_3_s_bend = 'PF_3_s_bend',
  PF_3_u_bend = 'PF_3_u_bend',
  PF_4_traffic_complexity = 'PF_4_traffic_complexity',
  PF_5_reduced_visibility = 'PF_5_reduced_visibility',
  PF_6_light_pollution_value = 'PF_6_light_pollution_value',
  W_atn = 'W_atn',
  W_bank_clearance = 'W_bank_clearance',
  W_bottom_surface = 'W_bottom_surface',
  W_channel_depth = 'W_channel_depth',
  W_cross_current = 'W_cross_current',
  W_longitudinal_current = 'W_longitudinal_current',
  W_manoeuvrability = 'W_manoeuvrability',
  W_speed = 'W_speed',
  W_wave_height = 'W_wave_height',
  W_wind = 'W_wind',
  bend_angle = 'bend_angle',
  bend_radius = 'bend_radius',
  bend_S_length = 'bend_S_length',
  bend_U_length = 'bend_U_length',
  BSI = 'BSI',
  channel_depth_value = 'channel_depth_value',
  MID_POINT = 'MID_POINT',
  PF_bend1 = 'PF_bend1',
  PF_bend2 = 'PF_bend2',
  W_channel = 'W_channel',
  aids_to_navigation_category = 'aids_to_navigation_category',
  bottom_surface_category = 'bottom_surface_category',
  channel_edge_type = 'channel_edge_type',
  channel_type = 'channel_type',
  cross_current_category = 'cross_current_category',
  longitudinal_current_category = 'longitudinal_current_category',
  number_of_lanes = 'number_of_lanes',
  PF_6_light_pollution = 'PF_6_light_pollution',
  PF_traffic_complexity = 'PF_traffic_complexity',
  PF_traffic_value = 'PF_traffic_value',
  PF_traffic_volume = 'PF_traffic_volume',
  vessel_speed_category = 'vessel_speed_category',
  visibility = 'visibility',
  wave_height_category = 'wave_height_category',
  wind_speed_category = 'wind_speed_category',
  draft_is_greater_than_depth = 'draft_is_greater_than_depth',
  ROUTELINE = 'ROUTELINE',
  SORTING_INDEX = 'SORTING_INDEX',
}

export const ResultTableColumns: FilteredColumnData<RivResultProperty>[] = [
  // ID:t
  {
    key: RivResultProperty.point_index,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RivResultProperty.GDO_GID,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.VAYLAT,
    isDefault: false,
    isFiltered: false,
  },
  // Riskiarvot
  {
    key: RivResultProperty.RISK_INDEX_SUM,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RivResultProperty.RIV_1_channel,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.RIV_2_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.RIV_3_s_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.RIV_3_u_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.RIV_4_traffic_complexity,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.RIV_5_reduced_visibility,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.RIV_6_light_pollution,
    isDefault: false,
    isFiltered: true,
  },
  // toistuvuus
  {
    key: RivResultProperty.PF_1_channel,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.PF_2_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.PF_3_s_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.PF_3_u_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.PF_4_traffic_complexity,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.PF_5_reduced_visibility,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.PF_6_light_pollution_value,
    isDefault: false,
    isFiltered: true,
  },
  // Vaikuttavuus
  {
    key: RivResultProperty.W_wave_height,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_atn,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_speed,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_manoeuvrability,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_longitudinal_current,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_bottom_surface,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_cross_current,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_bank_clearance,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_channel_depth,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.W_wind,
    isDefault: false,
    isFiltered: true,
  },
  // Väylän tiedot
  {
    key: RivResultProperty.W_channel,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RivResultProperty.channel_depth_value,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RivResultProperty.bend_S_length,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.bend_U_length,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.bend_angle,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RivResultProperty.bend_radius,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.PF_bend1,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.PF_bend2,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.BSI,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RivResultProperty.MID_POINT,
    isDefault: false,
    isFiltered: false,
  },
  // Syöteparametrit
  {
    key: RivResultProperty.wave_height_category,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.aids_to_navigation_category,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.vessel_speed_category,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.number_of_lanes,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.PF_traffic_complexity,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.PF_traffic_value,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.PF_traffic_volume,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.visibility,
    isDefault: false,
    isFiltered: false,
  },

  {
    key: RivResultProperty.longitudinal_current_category,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.bottom_surface_category,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.cross_current_category,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.channel_edge_type,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.PF_6_light_pollution,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.wind_speed_category,
    isDefault: false,
    isFiltered: false,
  },
  {
    key: RivResultProperty.channel_type,
    isDefault: false,
    isFiltered: false,
  },
];
