export type Risk = {
  // IDs
  readonly [RiskField.point_index]: number;
  readonly [RiskField.GDO_GID]: number;
  readonly [RiskField.VAYLAT]: number;

  // Risk values
  readonly [RiskField.RISK_INDEX_SUM]: number;
  readonly [RiskField.RIV_1_channel]: number;
  readonly [RiskField.RIV_2_bend]: number;
  readonly [RiskField.RIV_3_s_bend]: number;
  readonly [RiskField.RIV_3_u_bend]: number;
  readonly [RiskField.RIV_4_traffic_complexity]: number;
  readonly [RiskField.RIV_5_reduced_visibility]: number;
  readonly [RiskField.RIV_6_light_pollution]: number;

  // Presence factors
  readonly [RiskField.PF_1_channel]: number;
  readonly [RiskField.PF_2_bend]: number;
  readonly [RiskField.PF_3_s_bend]: number;
  readonly [RiskField.PF_3_u_bend]: number;
  readonly [RiskField.PF_4_traffic_complexity]: number;
  readonly [RiskField.PF_5_reduced_visibility]: number;
  readonly [RiskField.PF_6_light_pollution_value]: number;

  // Weights
  readonly [RiskField.W_atn]: number;
  readonly [RiskField.W_bank_clearance]: number;
  readonly [RiskField.W_bottom_surface]: number;
  readonly [RiskField.W_channel_depth]: number;
  readonly [RiskField.W_cross_current]: number;
  readonly [RiskField.W_longitudinal_current]: number;
  readonly [RiskField.W_manoeuvrability]: number;
  readonly [RiskField.W_speed]: number;
  readonly [RiskField.W_wave_height]: number;
  readonly [RiskField.W_wind]: number;

  // Channel information
  readonly [RiskField.bend_angle]: number;
  readonly [RiskField.bend_radius]: number;
  readonly [RiskField.bend_S_length]: number;
  readonly [RiskField.bend_U_length]: number;
  readonly [RiskField.BSI]: number;
  readonly [RiskField.channel_depth_value]: number;
  readonly [RiskField.PF_bend1]: number;
  readonly [RiskField.PF_bend2]: number;
  readonly [RiskField.W_channel]: number;
};

export enum RiskField {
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
  PF_bend1 = 'PF_bend1',
  PF_bend2 = 'PF_bend2',
  W_channel = 'W_channel',
}
