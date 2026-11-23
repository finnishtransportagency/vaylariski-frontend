import { Trans, useTranslation } from 'react-i18next';

import { Risk, RiskField } from './Risk.ts';
import { useNumber } from '../../values/Number/useNumber.ts';

export function useRisk() {
  const { t } = useTranslation('types');
  const { GetNumberValue } = useNumber();

  function GetRiskLabel(columnKey: RiskField) {
    return <Trans ns="types" i18nKey={`Risk.${columnKey}`} />;
  }

  function GetRiskCSVLabel(columnKey: RiskField): string {
    return t(`Risk.${columnKey}`);
  }

  function GetRiskValue(columnKey: RiskField, row: Risk): string {
    switch (columnKey) {
      case RiskField.point_index:
      case RiskField.GDO_GID:
      case RiskField.VAYLAT:
      case RiskField.RISK_INDEX_SUM:
      case RiskField.RIV_1_channel:
      case RiskField.RIV_2_bend:
      case RiskField.RIV_3_s_bend:
      case RiskField.RIV_3_u_bend:
      case RiskField.RIV_4_traffic_complexity:
      case RiskField.RIV_5_reduced_visibility:
      case RiskField.RIV_6_light_pollution:
      case RiskField.PF_1_channel:
      case RiskField.PF_2_bend:
      case RiskField.PF_3_s_bend:
      case RiskField.PF_3_u_bend:
      case RiskField.PF_4_traffic_complexity:
      case RiskField.PF_5_reduced_visibility:
      case RiskField.PF_6_light_pollution_value:
      case RiskField.W_atn:
      case RiskField.W_bank_clearance:
      case RiskField.W_bottom_surface:
      case RiskField.W_channel_depth:
      case RiskField.W_cross_current:
      case RiskField.W_longitudinal_current:
      case RiskField.W_manoeuvrability:
      case RiskField.W_speed:
      case RiskField.W_wave_height:
      case RiskField.W_wind:
      case RiskField.bend_angle:
      case RiskField.bend_radius:
      case RiskField.bend_S_length:
      case RiskField.bend_U_length:
      case RiskField.BSI:
      case RiskField.channel_depth_value:
      case RiskField.PF_bend1:
      case RiskField.PF_bend2:
      case RiskField.W_channel:
        return GetNumberValue(row[columnKey]);
    }
  }

  return { GetRiskLabel, GetRiskCSVLabel, GetRiskValue };
}
