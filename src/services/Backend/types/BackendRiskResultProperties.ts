// Must match JSON received from backend
export type BackendRiskResultProperties = {
  // IDs
  readonly point_index: number;
  readonly GDO_GID: number;
  readonly VAYLAT: number;

  // Risk values
  readonly RISK_INDEX_SUM: number;
  readonly RIV_1_channel: number;
  readonly RIV_2_bend: number;
  readonly RIV_3_s_bend: number;
  readonly RIV_3_u_bend: number;
  readonly RIV_4_traffic_complexity: number;
  readonly RIV_5_reduced_visibility: number;
  readonly RIV_6_light_pollution: number;

  // Presence factors
  readonly PF_1_channel: number;
  readonly PF_2_bend: number;
  readonly PF_3_s_bend: number;
  readonly PF_3_u_bend: number;
  readonly PF_4_traffic_complexity: number;
  readonly PF_5_reduced_visibility: number;
  readonly PF_6_light_pollution_value: number;

  // Weights
  readonly W_atn: number;
  readonly W_bank_clearance: number;
  readonly W_bottom_surface: number;
  readonly W_channel_depth: number;
  readonly W_cross_current: number;
  readonly W_longitudinal_current: number;
  readonly W_manoeuvrability: number;
  readonly W_speed: number;
  readonly W_wave_height: number;
  readonly W_wind: number;

  // Channel information
  readonly bend_angle: number;
  readonly bend_radius: number;
  readonly bend_S_length: number;
  readonly bend_U_length: number;
  readonly BSI: number;
  readonly channel_depth_value: number;
  readonly MID_POINT: number;
  readonly PF_bend1: number;
  readonly PF_bend2: number;
  readonly W_channel: number;

  // Input parameters
  readonly aids_to_navigation_category: 'moderate' | 'good' | 'excellent';
  readonly bottom_surface_category: 'smooth_and_soft' | 'rough_and_hard';
  readonly channel_edge_type:
    'gentle_slope' | 'sloping_edges' | 'steep_and_hard';
  readonly channel_type: 'inner' | 'outer';
  readonly cross_current_category: 'negligible' | 'low' | 'moderate' | 'strong';
  readonly longitudinal_current_category: 'negligible' | 'moderate' | 'strong';
  readonly number_of_lanes: 1 | 2;
  readonly PF_6_light_pollution:
    'negligible' | 'low' | 'moderate' | 'heavy' | 'very_heavy';
  readonly PF_traffic_complexity:
    'negligible' | 'low' | 'moderate' | 'high' | 'very_high';

  readonly PF_traffic_value: number;
  readonly PF_traffic_volume:
    'negligible' | 'low' | 'moderate' | 'heavy' | 'very_heavy';

  readonly vessel_speed_category: 'slow' | 'moderate' | 'fast';
  readonly visibility: number;
  readonly wave_height_category: 'low' | 'moderate' | 'high';
  readonly wind_speed_category: 'mild' | 'moderate' | 'strong';

  // Not shown, present in UI logic
  readonly draft_is_greater_than_depth: boolean;
  readonly ROUTELINE: string;

  // Not used in UI
  readonly SORTING_INDEX: number;
};
