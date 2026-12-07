import { FilteredColumnData } from '../components/CustomFilteredTable/CustomFilteredTable.tsx';
import { RiskField } from '../types/results/Risk/Risk.ts';

export const ResultTableColumns: FilteredColumnData<RiskField>[] = [
  // ID:t
  {
    key: RiskField.point_index,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RiskField.GDO_GID,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.VAYLAT,
    isDefault: false,
    isFiltered: false,
  },
  // Riskiarvot
  {
    key: RiskField.RISK_INDEX_SUM,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RiskField.RIV_1_channel,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.RIV_2_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.RIV_3_s_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.RIV_3_u_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.RIV_4_traffic_complexity,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.RIV_5_reduced_visibility,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.RIV_6_light_pollution,
    isDefault: false,
    isFiltered: true,
  },
  // toistuvuus
  {
    key: RiskField.PF_1_channel,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.PF_2_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.PF_3_s_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.PF_3_u_bend,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.PF_4_traffic_complexity,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.PF_5_reduced_visibility,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.PF_6_light_pollution_value,
    isDefault: false,
    isFiltered: true,
  },
  // Vaikuttavuus
  {
    key: RiskField.W_wave_height,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_atn,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_speed,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_manoeuvrability,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_longitudinal_current,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_bottom_surface,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_cross_current,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_bank_clearance,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_channel_depth,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.W_wind,
    isDefault: false,
    isFiltered: true,
  },
  // Väylän tiedot
  {
    key: RiskField.W_channel,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RiskField.channel_depth_value,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RiskField.bend_S_length,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.bend_U_length,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.bend_angle,
    isDefault: true,
    isFiltered: true,
  },
  {
    key: RiskField.bend_radius,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.PF_bend1,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.PF_bend2,
    isDefault: false,
    isFiltered: true,
  },
  {
    key: RiskField.BSI,
    isDefault: false,
    isFiltered: true,
  },
];
