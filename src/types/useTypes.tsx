import { useTranslation } from 'react-i18next';
import { BrowserStorageContextData } from '../contexts/BrowserStorageContext/BrowserStorageContextData.ts';
import { RiskProperty } from './RiskProperty.ts';
import { RiskProperties } from './RiskProperties.ts';
import { DefaultShip } from './DefaultShip.ts';
import { Wayarea } from './Wayarea.ts';
import { CalculationInterval } from './CalculationInterval.ts';
import { Change } from '../services/BrowserStorage/Change.ts';
import { useRiskSettings } from '../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { BoatManeuverabilityCoefficient } from './BoatManeuverabilityCoefficient.ts';
import { BoatTurningRadiusCoefficient } from './BoatTurningRadiusCoefficient.ts';
import { BoatSpeed } from './BoatSpeed.ts';
import { ChannelLanes } from './ChannelLanes.ts';
import { ChannelType } from './ChannelType.ts';
import { ChannelBottom } from './ChannelBottom.ts';
import { ChannelEdge } from './ChannelEdge.ts';
import { ChannelAids } from './ChannelAids.ts';
import { ChannelLightPollution } from './ChannelLightPollution.ts';
import { ChannelTrafficVolume } from './ChannelTrafficVolume.ts';
import { ChannelTrafficComplexity } from './ChannelTrafficComplexity.ts';
import { WindSpeed } from './WindSpeed.ts';
import { CrossCurrent } from './CrossCurrent.ts';
import { LongitudinalCurrent } from './LongitudinalCurrent.ts';
import { WaveHeight } from './WaveHeight.ts';

export function useTypes() {
  const { t } = useTranslation('types');
  const { riskSettings } = useRiskSettings();

  function BrowserSettingsContextDataToString(
    option: BrowserStorageContextData
  ): string {
    return !!option.date
      ? t('BrowserSettingsContextData', {
          name: option.name,
          date: option.date,
        })
      : t('BrowserSettingsContextDataNoDate', {
          name: option.name,
        });
  }

  function RivResultPropertyToString(columnKey: RiskProperty): string {
    return t(`RivResultProperty.${columnKey}`);
  }

  function DefaultShipToString(boat?: DefaultShip): string {
    return boat ? t('DefaultShipTitle', { boat }) : t('DefaultShipTitleNone');
  }

  function RivResultPropertyToValue(
    columnKey: RiskProperty,
    row: RiskProperties
  ): string | number | boolean {
    switch (columnKey) {
      // ID values
      case RiskProperty.point_index:
      case RiskProperty.GDO_GID:
      case RiskProperty.VAYLAT:
        return row[columnKey];
      // Calculation results (all numbers)
      case RiskProperty.RISK_INDEX_SUM:
      case RiskProperty.RIV_1_channel:
      case RiskProperty.RIV_2_bend:
      case RiskProperty.RIV_3_s_bend:
      case RiskProperty.RIV_3_u_bend:
      case RiskProperty.RIV_4_traffic_complexity:
      case RiskProperty.RIV_5_reduced_visibility:
      case RiskProperty.RIV_6_light_pollution:
      case RiskProperty.PF_1_channel:
      case RiskProperty.PF_2_bend:
      case RiskProperty.PF_3_s_bend:
      case RiskProperty.PF_3_u_bend:
      case RiskProperty.PF_4_traffic_complexity:
      case RiskProperty.PF_5_reduced_visibility:
      case RiskProperty.PF_6_light_pollution_value:
      case RiskProperty.W_atn:
      case RiskProperty.W_bank_clearance:
      case RiskProperty.W_bottom_surface:
      case RiskProperty.W_channel_depth:
      case RiskProperty.W_cross_current:
      case RiskProperty.W_longitudinal_current:
      case RiskProperty.W_manoeuvrability:
      case RiskProperty.W_speed:
      case RiskProperty.W_wave_height:
      case RiskProperty.W_wind:
      case RiskProperty.bend_angle:
      case RiskProperty.bend_radius:
      case RiskProperty.bend_S_length:
      case RiskProperty.bend_U_length:
      case RiskProperty.BSI:
      case RiskProperty.channel_depth_value:
      case RiskProperty.PF_bend1:
      case RiskProperty.PF_bend2:
      case RiskProperty.W_channel:
      case RiskProperty.MID_POINT:
        return row[columnKey];
      // Input types, many of which have special values
      //  so we'll just take them from browser itself because they
      //  should be removed from backend anyway
      case RiskProperty.aids_to_navigation_category:
        return ChannelAidsToString(riskSettings.channel.aids_to_navigation);
      case RiskProperty.bottom_surface_category:
        return ChannelBottomToString(riskSettings.channel.bottom_surface);
      case RiskProperty.channel_edge_type:
        return ChannelEdgeToString(riskSettings.channel.channel_edge);
      case RiskProperty.channel_type:
        return ChannelTypeToString(riskSettings.channel.type);
      case RiskProperty.cross_current_category:
        return CrossCurrentToString(riskSettings.environment.cross_current);
      case RiskProperty.longitudinal_current_category:
        return LongitudinalCurrentToString(
          riskSettings.environment.longitudinal_current
        );
      case RiskProperty.number_of_lanes:
        return ChannelLanesToString(riskSettings.channel.number_of_lanes);
      case RiskProperty.PF_6_light_pollution:
        return ChannelLightPollutionToString(
          riskSettings.channel.light_pollution
        );
      case RiskProperty.PF_traffic_complexity:
        return ChannelTrafficComplexityToString(
          riskSettings.channel.traffic_complexity
        );
      case RiskProperty.PF_traffic_value:
        return row[columnKey]; // This might've been an intermediate result
      case RiskProperty.PF_traffic_volume:
        return ChannelTrafficVolumeToString(
          riskSettings.channel.traffic_volume
        );
      case RiskProperty.vessel_speed_category:
        return BoatSpeedToString(riskSettings.boat.speed);
      case RiskProperty.visibility:
        return riskSettings.channel.visibility;
      case RiskProperty.wave_height_category:
        return WaveHeightToString(riskSettings.environment.wave_height);
      case RiskProperty.wind_speed_category:
        return WindSpeedToString(riskSettings.environment.wind_speed);
      // Ignore the following:
      default:
      case RiskProperty.draft_is_greater_than_depth:
      case RiskProperty.ROUTELINE:
      case RiskProperty.SORTING_INDEX:
        return '';
    }
  }

  function BoatManeuverabilityCoefficientToString(
    value: BoatManeuverabilityCoefficient
  ): string {
    return t(`BoatManeuverabilityCoefficient.${value}`);
  }

  function BoatTurningRadiusCoefficientToString(
    value: BoatTurningRadiusCoefficient
  ): string {
    return t(`BoatTurningRadiusCoefficient.${value}`);
  }

  function BoatSpeedToString(value: BoatSpeed): string {
    return t(`BoatSpeed.${value}`);
  }

  function WayareaNameToString(wayareaName?: Wayarea): string {
    return wayareaName
      ? t('WayareaNameTitle', { wayareaName })
      : t('WayareaNameTitleNone');
  }

  function CalculationIntervalToString(interval: CalculationInterval): string {
    return t('CalculationInterval', { interval: interval.valueOf() });
  }

  function ChannelLanesToString(lanes: ChannelLanes): string {
    return t(`ChannelLanes.${lanes}`);
  }

  function ChannelTypeToString(type: ChannelType): string {
    return t(`ChannelType.${type}`);
  }

  function ChannelBottomToString(value: ChannelBottom): string {
    return t(`ChannelBottom.${value}`);
  }

  function ChannelEdgeToString(value: ChannelEdge): string {
    return t(`ChannelEdge.${value}`);
  }

  function ChannelAidsToString(value: ChannelAids): string {
    return t(`ChannelAids.${value}`);
  }

  function ChannelLightPollutionToString(value: ChannelLightPollution): string {
    return t(`ChannelLightPollution.${value}`);
  }

  function ChannelTrafficVolumeToString(value: ChannelTrafficVolume): string {
    return t(`ChannelTrafficVolume.${value}`);
  }

  function ChannelTrafficComplexityToString(
    value: ChannelTrafficComplexity
  ): string {
    return t(`ChannelTrafficComplexity.${value}`);
  }

  function WindSpeedToString(value: WindSpeed): string {
    return t(`WindSpeed.${value}`);
  }
  function CrossCurrentToString(value: CrossCurrent): string {
    return t(`CrossCurrent.${value}`);
  }
  function LongitudinalCurrentToString(value: LongitudinalCurrent): string {
    return t(`LongitudinalCurrent.${value}`);
  }
  function WaveHeightToString(value: WaveHeight): string {
    return t(`WaveHeight.${value}`);
  }

  function ChannelEdgeMultiplierToString(
    boatSpeed: BoatSpeed,
    channelEdge: ChannelEdge
  ): string {
    return t(`ChannelEdgeMultiplier.${boatSpeed}.${channelEdge}`);
  }
  function WindSpeedMultiplierToString(
    boatSpeed: BoatSpeed,
    windSpeed: WindSpeed
  ): string {
    return t(`WindSpeedMultiplier.${boatSpeed}.${windSpeed}`);
  }

  const BOAT_CHANGES: Change[] = [
    { name: t('Boat.length'), value: (s) => s.boat.length },
    { name: t('Boat.beam'), value: (s) => s.boat.beam },
    { name: t('Boat.draft'), value: (s) => s.boat.draft },
    { name: t('Boat.speed'), value: (s) => BoatSpeedToString(s.boat.speed) },
    {
      name: t('Boat.maneuverability_coefficient_simple'),
      value: (s) =>
        BoatManeuverabilityCoefficientToString(
          s.boat.maneuverability_coefficient
        ),
    },
    {
      name: t('Boat.turning_radius_coefficient_simple'),
      value: (s) =>
        BoatTurningRadiusCoefficientToString(s.boat.turning_radius_coefficient),
    },
  ];

  const ENVIRONMENT_CHANGES: Change[] = [
    {
      name: t('WindSpeedTitle'),
      value: (s) => WindSpeedToString(s.environment.wind_speed),
    },
    {
      name: t('CrossCurrentTitle'),
      value: (s) => CrossCurrentToString(s.environment.cross_current),
    },
    {
      name: t('LongitudinalCurrentTitle'),
      value: (s) =>
        LongitudinalCurrentToString(s.environment.longitudinal_current),
    },
    {
      name: t('WaveHeightTitle'),
      value: (s) => WaveHeightToString(s.environment.wave_height),
    },
  ];

  const CHANNEL_CHANGES: Change[] = [
    {
      name: 'Valittu väylä',
      value: (s) => WayareaNameToString(s.channel.selected_channel),
    },
    {
      name: t('ChannelLanesTitle'),
      value: (s) => ChannelLanesToString(s.channel.number_of_lanes),
    },
    {
      name: t('ChannelTypeTitle'),
      value: (s) => ChannelTypeToString(s.channel.type),
    },
    {
      name: t('ChannelBottomTitle'),
      value: (s) => ChannelBottomToString(s.channel.bottom_surface),
    },
    {
      name: t('ChannelEdgeTitle'),
      value: (s) => ChannelEdgeToString(s.channel.channel_edge),
    },
    {
      name: t('ChannelAidsTitle'),
      value: (s) => ChannelAidsToString(s.channel.aids_to_navigation),
    },
    { name: t('ChannelVisibilityTitle'), value: (s) => s.channel.visibility },
    {
      name: t('ChannelLightPollutionTitle'),
      value: (s) => ChannelLightPollutionToString(s.channel.light_pollution),
    },
    {
      name: t('ChannelTrafficVolumeTitle'),
      value: (s) => ChannelTrafficVolumeToString(s.channel.traffic_volume),
    },
    {
      name: t('ChannelTrafficComplexityTitle'),
      value: (s) =>
        ChannelTrafficComplexityToString(s.channel.traffic_complexity),
    },
  ];

  const MULTIPLIER_CHANGES: Change[] = [
    {
      name: t('WeightFactors.channel'),
      value: (s) => s.multipliers.weight_factors.channel,
    },
    {
      name: t('WeightFactors.bend'),
      value: (s) => s.multipliers.weight_factors.bend,
    },
    {
      name: t('WeightFactors.s_bend'),
      value: (s) => s.multipliers.weight_factors.s_bend,
    },
    {
      name: t('WeightFactors.u_bend'),
      value: (s) => s.multipliers.weight_factors.u_bend,
    },
    {
      name: t('WeightFactors.traffic_complexity'),
      value: (s) => s.multipliers.weight_factors.traffic_complexity,
    },
    {
      name: t('WeightFactors.reduced_visibility'),
      value: (s) => s.multipliers.weight_factors.reduced_visibility,
    },
    {
      name: t('WeightFactors.light_pollution'),
      value: (s) => s.multipliers.weight_factors.light_pollution,
    },
    {
      name: ChannelEdgeMultiplierToString(BoatSpeed.SLOW, ChannelEdge.GENTLE),
      value: (s) => s.multipliers.channel_edge.slow.gentle_slope,
    },
    {
      name: ChannelEdgeMultiplierToString(
        BoatSpeed.MODERATE,
        ChannelEdge.GENTLE
      ),
      value: (s) => s.multipliers.channel_edge.moderate.gentle_slope,
    },
    {
      name: ChannelEdgeMultiplierToString(BoatSpeed.FAST, ChannelEdge.GENTLE),
      value: (s) => s.multipliers.channel_edge.fast.gentle_slope,
    },
    {
      name: ChannelEdgeMultiplierToString(BoatSpeed.SLOW, ChannelEdge.SLOPING),
      value: (s) => s.multipliers.channel_edge.slow.sloping_edges,
    },
    {
      name: ChannelEdgeMultiplierToString(
        BoatSpeed.MODERATE,
        ChannelEdge.SLOPING
      ),
      value: (s) => s.multipliers.channel_edge.moderate.sloping_edges,
    },
    {
      name: ChannelEdgeMultiplierToString(BoatSpeed.FAST, ChannelEdge.SLOPING),
      value: (s) => s.multipliers.channel_edge.fast.sloping_edges,
    },
    {
      name: ChannelEdgeMultiplierToString(BoatSpeed.SLOW, ChannelEdge.STEEP),
      value: (s) => s.multipliers.channel_edge.slow.steep_and_hard,
    },
    {
      name: ChannelEdgeMultiplierToString(
        BoatSpeed.MODERATE,
        ChannelEdge.STEEP
      ),
      value: (s) => s.multipliers.channel_edge.moderate.steep_and_hard,
    },
    {
      name: ChannelEdgeMultiplierToString(BoatSpeed.FAST, ChannelEdge.STEEP),
      value: (s) => s.multipliers.channel_edge.fast.steep_and_hard,
    },
    {
      name: t('ChannelDepthMultiplier.inner.deep'),
      value: (s) => s.multipliers.channel_depth.inner.deep,
    },
    {
      name: t('ChannelDepthMultiplier.inner.medium'),
      value: (s) => s.multipliers.channel_depth.inner.medium,
    },
    {
      name: t('ChannelDepthMultiplier.inner.shallow'),
      value: (s) => s.multipliers.channel_depth.inner.shallow,
    },
    {
      name: t('ChannelDepthMultiplier.outer.deep'),
      value: (s) => s.multipliers.channel_depth.outer.deep,
    },
    {
      name: t('ChannelDepthMultiplier.outer.medium'),
      value: (s) => s.multipliers.channel_depth.outer.medium,
    },
    {
      name: t('ChannelDepthMultiplier.outer.shallow'),
      value: (s) => s.multipliers.channel_depth.outer.shallow,
    },
    {
      name: t('WindSpeedMultiplier.slow.mild'),
      value: (s) => s.multipliers.wind_speed.slow.mild,
    },
    {
      name: t('WindSpeedMultiplier.moderate.mild'),
      value: (s) => s.multipliers.wind_speed.moderate.mild,
    },
    {
      name: t('WindSpeedMultiplier.fast.mild'),
      value: (s) => s.multipliers.wind_speed.fast.mild,
    },
    {
      name: t('WindSpeedMultiplier.slow.moderate'),
      value: (s) => s.multipliers.wind_speed.slow.moderate,
    },
    {
      name: t('WindSpeedMultiplier.moderate.moderate'),
      value: (s) => s.multipliers.wind_speed.moderate.moderate,
    },
    {
      name: t('WindSpeedMultiplier.fast.moderate'),
      value: (s) => s.multipliers.wind_speed.fast.moderate,
    },
    {
      name: t('WindSpeedMultiplier.slow.strong'),
      value: (s) => s.multipliers.wind_speed.slow.strong,
    },
    {
      name: t('WindSpeedMultiplier.moderate.strong'),
      value: (s) => s.multipliers.wind_speed.moderate.strong,
    },
    {
      name: t('WindSpeedMultiplier.fast.strong'),
      value: (s) => s.multipliers.wind_speed.fast.strong,
    },
  ];

  const BEND_CHANGES: Change[] = [
    { name: t('BendAngleMultiplier.1'), value: (s) => s.bend.bend_angle[1] },
    { name: t('BendAngleMultiplier.2'), value: (s) => s.bend.bend_angle[2] },
    { name: t('BendAngleMultiplier.3'), value: (s) => s.bend.bend_angle[3] },
    { name: t('BendAngleMultiplier.4'), value: (s) => s.bend.bend_angle[4] },
    { name: t('BendAngleMultiplier.5'), value: (s) => s.bend.bend_angle[5] },
    {
      name: t('BendAngleLimit.1'),
      value: (s) => s.bend.bend_angle_limits[1],
    },
    {
      name: t('BendAngleLimit.2'),
      value: (s) => s.bend.bend_angle_limits[2],
    },
    {
      name: t('BendAngleLimit.3'),
      value: (s) => s.bend.bend_angle_limits[3],
    },
    {
      name: t('BendAngleLimit.4'),
      value: (s) => s.bend.bend_angle_limits[4],
    },
    { name: t('BendRadiusMultiplier.1'), value: (s) => s.bend.bend_radius[1] },
    { name: t('BendRadiusMultiplier.2'), value: (s) => s.bend.bend_radius[2] },
    { name: t('BendRadiusMultiplier.3'), value: (s) => s.bend.bend_radius[3] },
    { name: t('BendRadiusMultiplier.4'), value: (s) => s.bend.bend_radius[4] },
    { name: t('BendRadiusMultiplier.5'), value: (s) => s.bend.bend_radius[5] },
    {
      name: t('BendRadiusLimit.1'),
      value: (s) => s.bend.bend_radius_limits[1],
    },
    {
      name: t('BendRadiusLimit.2'),
      value: (s) => s.bend.bend_radius_limits[2],
    },
    {
      name: t('BendRadiusLimit.3'),
      value: (s) => s.bend.bend_radius_limits[3],
    },
    {
      name: t('BendRadiusLimit.4'),
      value: (s) => s.bend.bend_radius_limits[4],
    },
    { name: t('SBendMultiplier.1'), value: (s) => s.bend.S_bend[1] },
    { name: t('SBendMultiplier.2'), value: (s) => s.bend.S_bend[2] },
    { name: t('SBendMultiplier.3'), value: (s) => s.bend.S_bend[3] },
    { name: t('SBendMultiplier.4'), value: (s) => s.bend.S_bend[4] },
    { name: t('SBendMultiplier.5'), value: (s) => s.bend.S_bend[5] },
    { name: t('UBendMultiplier.1'), value: (s) => s.bend.U_bend[1] },
    { name: t('UBendMultiplier.2'), value: (s) => s.bend.U_bend[2] },
    { name: t('UBendMultiplier.3'), value: (s) => s.bend.U_bend[3] },
    { name: t('UBendMultiplier.4'), value: (s) => s.bend.U_bend[4] },
    { name: t('UBendMultiplier.5'), value: (s) => s.bend.U_bend[5] },
  ];

  const RISK_CHANGES: Change[] = [
    {
      name: t('useChannelMinimumWidthTitle'),
      value: (s) => t(`ChannelMinimumWidth.${s.useChannelMinimumWidth}`),
    },
    {
      name: t('CalculationIntervalTitle'),
      value: (s) => CalculationIntervalToString(s.calculationInterval),
    },
    ...BOAT_CHANGES,
    ...CHANNEL_CHANGES,
    ...ENVIRONMENT_CHANGES,
    ...MULTIPLIER_CHANGES,
    ...BEND_CHANGES,
  ];

  return {
    BrowserSettingsContextDataToString,
    CalculationIntervalToString,
    ChannelAidsToString,
    ChannelBottomToString,
    ChannelEdgeToString,
    ChannelEdgeMultiplierToString,
    ChannelLanesToString,
    ChannelLightPollutionToString,
    ChannelTrafficComplexityToString,
    ChannelTrafficVolumeToString,
    ChannelTypeToString,
    CrossCurrentToString,
    DefaultShipToString,
    LongitudinalCurrentToString,
    RivResultPropertyToString,
    RivResultPropertyToValue,
    BoatManeuverabilityCoefficientToString,
    BoatTurningRadiusCoefficientToString,
    BoatSpeedToString,
    WaveHeightToString,
    WayareaNameToString,
    WindSpeedToString,
    WindSpeedMultiplierToString,
    type: t,
    RISK_CHANGES,
  };
}
