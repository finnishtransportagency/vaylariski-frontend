import { RiskProperty } from './RiskProperty.ts';

export type RiskProperties = {
  // IDs
  readonly [RiskProperty.point_index]: number;
  readonly [RiskProperty.GDO_GID]: number;
  readonly [RiskProperty.VAYLAT]: number;

  // Risk values
  readonly [RiskProperty.RISK_INDEX_SUM]: number;
  readonly [RiskProperty.RIV_1_channel]: number;
  readonly [RiskProperty.RIV_2_bend]: number;
  readonly [RiskProperty.RIV_3_s_bend]: number;
  readonly [RiskProperty.RIV_3_u_bend]: number;
  readonly [RiskProperty.RIV_4_traffic_complexity]: number;
  readonly [RiskProperty.RIV_5_reduced_visibility]: number;
  readonly [RiskProperty.RIV_6_light_pollution]: number;

  // Presence factors
  readonly [RiskProperty.PF_1_channel]: number;
  readonly [RiskProperty.PF_2_bend]: number;
  readonly [RiskProperty.PF_3_s_bend]: number;
  readonly [RiskProperty.PF_3_u_bend]: number;
  readonly [RiskProperty.PF_4_traffic_complexity]: number;
  readonly [RiskProperty.PF_5_reduced_visibility]: number;
  readonly [RiskProperty.PF_6_light_pollution_value]: number;

  // Weights
  readonly [RiskProperty.W_atn]: number;
  readonly [RiskProperty.W_bank_clearance]: number;
  readonly [RiskProperty.W_bottom_surface]: number;
  readonly [RiskProperty.W_channel_depth]: number;
  readonly [RiskProperty.W_cross_current]: number;
  readonly [RiskProperty.W_longitudinal_current]: number;
  readonly [RiskProperty.W_manoeuvrability]: number;
  readonly [RiskProperty.W_speed]: number;
  readonly [RiskProperty.W_wave_height]: number;
  readonly [RiskProperty.W_wind]: number;

  // Channel information
  readonly [RiskProperty.bend_angle]: number;
  readonly [RiskProperty.bend_radius]: number;
  readonly [RiskProperty.bend_S_length]: number;
  readonly [RiskProperty.bend_U_length]: number;
  readonly [RiskProperty.BSI]: number;
  readonly [RiskProperty.channel_depth_value]: number;
  readonly [RiskProperty.MID_POINT]: number;
  readonly [RiskProperty.PF_bend1]: number;
  readonly [RiskProperty.PF_bend2]: number;
  readonly [RiskProperty.W_channel]: number;

  // Input parameters
  readonly [RiskProperty.aids_to_navigation_category]:
    'moderate' | 'good' | 'excellent';
  readonly [RiskProperty.bottom_surface_category]:
    'smooth_and_soft' | 'rough_and_hard';
  readonly [RiskProperty.channel_edge_type]:
    'gentle_slope' | 'sloping_edges' | 'steep_and_hard';
  readonly [RiskProperty.channel_type]: 'inner' | 'outer';
  readonly [RiskProperty.cross_current_category]:
    'negligible' | 'low' | 'moderate' | 'strong';
  readonly [RiskProperty.longitudinal_current_category]:
    'negligible' | 'moderate' | 'strong';
  readonly [RiskProperty.number_of_lanes]: 1 | 2;
  readonly [RiskProperty.PF_6_light_pollution]:
    'negligible' | 'low' | 'moderate' | 'heavy' | 'very_heavy';
  readonly [RiskProperty.PF_traffic_complexity]:
    'negligible' | 'low' | 'moderate' | 'high' | 'very_high';

  readonly [RiskProperty.PF_traffic_value]: number;
  readonly [RiskProperty.PF_traffic_volume]:
    'negligible' | 'low' | 'moderate' | 'heavy' | 'very_heavy';

  readonly [RiskProperty.vessel_speed_category]: 'slow' | 'moderate' | 'fast';
  readonly [RiskProperty.visibility]: number;
  readonly [RiskProperty.wave_height_category]: 'low' | 'moderate' | 'high';
  readonly [RiskProperty.wind_speed_category]: 'mild' | 'moderate' | 'strong';

  // Not shown, present in UI logic
  readonly [RiskProperty.draft_is_greater_than_depth]: boolean;
  readonly [RiskProperty.ROUTELINE]: string;

  // Not used in UI
  readonly [RiskProperty.SORTING_INDEX]: number;
};
