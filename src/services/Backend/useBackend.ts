import { FeatureCollection, Point, Polygon } from 'geojson';
import { useTranslation } from 'react-i18next';

import useHttp from './http-common.ts';

import { BackendDefaultShipResult } from './types/BackendDefaultShipResult.ts';
import { BackendRiskResultProperties } from './types/BackendRiskResultProperties.ts';
import { BackendRiskSettings } from './types/BackendRiskSettings.ts';
import { BackendTestResult } from './types/BackendTestResult.ts';
import { BackendWayareaResult } from './types/BackendWayareaResult.ts';
import {
  BoatOption,
  BoatOptionField,
} from '../../types/results/BoatOption/BoatOption.ts';
import { BoatSpeed } from '../../types/values/BoatSpeed/BoatSpeed.ts';
import { Channel, ChannelField } from '../../types/results/Channel/Channel.ts';
import { ChannelEdge } from '../../types/values/ChannelEdge/ChannelEdge.ts';
import { ChannelType } from '../../types/values/ChannelType/ChannelType.ts';
import { GeoPoints, GeoPolygons } from '../../types/results/GeoJson.ts';
import { Risk, RiskField } from '../../types/results/Risk/Risk.ts';
import { RiskSettings } from '../../types/settings/RiskSettings/RiskSettings.ts';
import {
  WayareaOption,
  WayareaOptionField,
} from '../../types/results/WayareaOption/WayareaOption.ts';
import { WindSpeed } from '../../types/values/WindSpeed/WindSpeed.ts';
import { useChannel } from '../../contexts/ChannelContext/ChannelContext.tsx';
import { useCustomTab } from '../../contexts/CustomTabContext/CustomTabContext.tsx';
import { useDefaultShip } from '../../contexts/BoatContext/BoatContext.tsx';
import { useNotification } from '../../contexts/NotificationContext/NotificationContext.tsx';
import { useNumber } from '../../types/values/Number/useNumber.ts';
import { useRisk } from '../../contexts/RiskContext/RiskContext.tsx';
import { useRiskSettings } from '../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { useSpinner } from '../../contexts/SpinnerContext/SpinnerContext.tsx';
import { useUserSelection } from '../../contexts/UserSelectionContext/UserSelectionContext.tsx';
import { useWayarea } from '../../contexts/WayareaContext/WayareaContext.tsx';
import { useWayareaOption } from '../../types/results/WayareaOption/useWayareaOption.tsx';

/**
 * Convert UI internal variables to the format required by back end
 *
 * This is done to separate the UI domain logic from backend API specification.
 * @param settings Risk settings converted to backend parameters
 * @returns Backend risk parameters
 */
function toRiskParameters(settings: RiskSettings): BackendRiskSettings {
  return {
    calculation_interval: settings.calculationInterval,
    boat: {
      length: settings.boat.length,
      speed: settings.boat.speed,
      beam: settings.boat.beam,
      draft: settings.boat.draft,
      C_manoeuvrability: settings.boat.maneuverability_coefficient,
      C_turning_radius: settings.boat.turning_radius_coefficient,
    },
    navline: {
      starting_gdo_gid: '',
      calculation_params: {
        operating_conditions: {
          wind_speed: settings.environment.wind_speed,
          cross_current_speed: settings.environment.cross_current,
          longitudinal_current_speed: settings.environment.longitudinal_current,
          wave_height: settings.environment.wave_height,
        },
        other: {
          traffic_volume: settings.channel.traffic_volume,
          traffic_complexity: settings.channel.traffic_complexity,
          visibility: settings.channel.visibility,
          light_pollution: settings.channel.light_pollution,
        },
        type: settings.channel.type,
        number_of_lanes: settings.channel.number_of_lanes,
        bottom_surface: settings.channel.bottom_surface,
        channel_edge: settings.channel.channel_edge,
        aids_to_navigation: settings.channel.aids_to_navigation,
        bend_radius: 'inf',
        bend_angle: 0,
        distance_between_bends: 'inf',
        use_new_width_calculation: settings.useChannelMinimumWidth,
      },
    },
    weightfactors: {
      WF_channel: settings.multipliers.weight_factors.channel,
      WF_bend: settings.multipliers.weight_factors.channel,
      WF_s_bend: settings.multipliers.weight_factors.s_bend,
      WF_u_bend: settings.multipliers.weight_factors.u_bend,
      WF_traffic_complexity:
        settings.multipliers.weight_factors.traffic_complexity,
      WF_reduced_visibility:
        settings.multipliers.weight_factors.reduced_visibility,
      WF_light_pollution: settings.multipliers.weight_factors.light_pollution,
    },
    bank_clearance_wf: {
      edge_category_gentle_fast:
        settings.multipliers.channel_edge[BoatSpeed.FAST][ChannelEdge.GENTLE],
      edge_category_gentle_moderate:
        settings.multipliers.channel_edge[BoatSpeed.MODERATE][
          ChannelEdge.GENTLE
        ],
      edge_category_gentle_slow:
        settings.multipliers.channel_edge[BoatSpeed.SLOW][ChannelEdge.GENTLE],
      edge_category_sloping_fast:
        settings.multipliers.channel_edge[BoatSpeed.FAST][ChannelEdge.SLOPING],
      edge_category_sloping_moderate:
        settings.multipliers.channel_edge[BoatSpeed.MODERATE][
          ChannelEdge.SLOPING
        ],
      edge_category_sloping_slow:
        settings.multipliers.channel_edge[BoatSpeed.SLOW][ChannelEdge.SLOPING],
      edge_category_steep_fast:
        settings.multipliers.channel_edge[BoatSpeed.FAST][ChannelEdge.STEEP],
      edge_category_steep_moderate:
        settings.multipliers.channel_edge[BoatSpeed.MODERATE][
          ChannelEdge.STEEP
        ],
      edge_category_steep_slow:
        settings.multipliers.channel_edge[BoatSpeed.SLOW][ChannelEdge.STEEP],
    },
    channel_depth_wf: {
      deep_inner_channel:
        settings.multipliers.channel_depth[ChannelType.INNER].deep,
      medium_deep_inner_channel:
        settings.multipliers.channel_depth[ChannelType.INNER].medium,
      shallow_inner_channel:
        settings.multipliers.channel_depth[ChannelType.INNER].shallow,
      deep_outer_channel:
        settings.multipliers.channel_depth[ChannelType.OUTER].deep,
      medium_deep_outer_channel:
        settings.multipliers.channel_depth[ChannelType.OUTER].medium,
      shallow_outer_channel:
        settings.multipliers.channel_depth[ChannelType.OUTER].shallow,
    },
    wind_wf: {
      mild_wind_fast_vessel:
        settings.multipliers.wind_speed[BoatSpeed.FAST][WindSpeed.MILD],
      mild_wind_moderate_vessel:
        settings.multipliers.wind_speed[BoatSpeed.MODERATE][WindSpeed.MILD],
      mild_wind_slow_vessel:
        settings.multipliers.wind_speed[BoatSpeed.SLOW][WindSpeed.MILD],
      moderate_wind_fast_vessel:
        settings.multipliers.wind_speed[BoatSpeed.FAST][WindSpeed.MODERATE],
      moderate_wind_moderate_vessel:
        settings.multipliers.wind_speed[BoatSpeed.MODERATE][WindSpeed.MODERATE],
      moderate_wind_slow_vessel:
        settings.multipliers.wind_speed[BoatSpeed.SLOW][WindSpeed.MODERATE],
      strong_wind_fast_vessel:
        settings.multipliers.wind_speed[BoatSpeed.FAST][WindSpeed.STRONG],
      strong_wind_moderate_vessel:
        settings.multipliers.wind_speed[BoatSpeed.MODERATE][WindSpeed.STRONG],
      strong_wind_slow_vessel:
        settings.multipliers.wind_speed[BoatSpeed.SLOW][WindSpeed.STRONG],
    },
    navline_angle_params: [],
    PF_bend_parameters: {
      bend_ratio_lim_1: settings.bend.bend_radius_limits[1],
      bend_ratio_lim_2: settings.bend.bend_radius_limits[2],
      bend_ratio_lim_3: settings.bend.bend_radius_limits[3],
      bend_ratio_lim_4: settings.bend.bend_radius_limits[4],

      PF_bend_radius_1: settings.bend.bend_radius[1],
      PF_bend_radius_2: settings.bend.bend_radius[2],
      PF_bend_radius_3: settings.bend.bend_radius[3],
      PF_bend_radius_4: settings.bend.bend_radius[4],
      PF_bend_radius_5: settings.bend.bend_radius[5],

      bend_angle_lim_1: settings.bend.bend_angle_limits[1],
      bend_angle_lim_2: settings.bend.bend_angle_limits[2],
      bend_angle_lim_3: settings.bend.bend_angle_limits[3],
      bend_angle_lim_4: settings.bend.bend_angle_limits[4],

      PF_bend_angle_1: settings.bend.bend_angle[1],
      PF_bend_angle_2: settings.bend.bend_angle[2],
      PF_bend_angle_3: settings.bend.bend_angle[3],
      PF_bend_angle_4: settings.bend.bend_angle[4],
      PF_bend_angle_5: settings.bend.bend_angle[5],
    },
    S_bend_multipliers: {
      S_bend_multiplier_1: settings.bend.S_bend[1],
      S_bend_multiplier_2: settings.bend.S_bend[2],
      S_bend_multiplier_3: settings.bend.S_bend[3],
      S_bend_multiplier_4: settings.bend.S_bend[4],
      S_bend_multiplier_5: settings.bend.S_bend[5],
    },
    U_bend_multipliers: {
      U_bend_multiplier_1: settings.bend.U_bend[1],
      U_bend_multiplier_2: settings.bend.U_bend[2],
      U_bend_multiplier_3: settings.bend.U_bend[3],
      U_bend_multiplier_4: settings.bend.U_bend[4],
      U_bend_multiplier_5: settings.bend.U_bend[5],
    },
  } as BackendRiskSettings;
}

export default function useBackend() {
  const { t } = useTranslation('backend');
  const { GetWayareOptionNameString } = useWayareaOption();
  const { setSpinnerVisibility } = useSpinner();
  const { get, post } = useHttp();
  const { updateDefaultShips } = useDefaultShip();
  const { updateWayareaNames } = useWayarea();
  const { riskSettings } = useRiskSettings();
  const { setChannelGeometry } = useChannel();
  const { setRiskGeometry } = useRisk();
  const { setNotificationStatus } = useNotification();
  const { setMainTab } = useCustomTab();
  const { selectRiskPointIndex } = useUserSelection();
  const { RoundNumber } = useNumber();

  async function fetchAllDefaultShips(): Promise<BoatOption[]> {
    const boats: BackendDefaultShipResult[] =
      (await get<BackendDefaultShipResult[], undefined>(
        'get_all_default_ships'
      )) ?? [];

    boats.sort((a, b) => {
      const boatNameA = a.VAY_NIMISU.toLowerCase();
      const boatNameB = b.VAY_NIMISU.toLowerCase();
      if (boatNameA > boatNameB) {
        return 1;
      }
      if (boatNameB > boatNameA) {
        return -1;
      }
      return 0;
    });

    // Map the data received from backend into what we actually use in the UI
    // Separates backend changes from UI logic
    return boats.map(
      (boat) =>
        ({
          [BoatOptionField.VAY_NIMISU]: boat.VAY_NIMISU,
          [BoatOptionField.JNRO]: boat.JNRO,
          [BoatOptionField.PITUUS]: boat.PITUUS,
          [BoatOptionField.LEVEYS]: boat.LEVEYS,
          [BoatOptionField.SYVAYS]: boat.SYVAYS,
          [BoatOptionField.KOKO]: boat.KOKO,
          [BoatOptionField.SELITE]: boat.SELITE,
          [BoatOptionField.RUNKO_TKERROIN]: boat.RUNKO_TKERROIN,
        }) as BoatOption
    );
  }

  async function fetchWayareaNames(): Promise<WayareaOption[]> {
    const wayareas =
      (await get<BackendWayareaResult[], undefined>('wayarea_names')) ?? [];

    wayareas.sort((a, b) => {
      const wayareaNameA = a.NIMIFI.toLowerCase();
      const wayareaNameB = b.NIMIFI.toLowerCase();
      if (wayareaNameA > wayareaNameB) {
        return 1;
      }
      if (wayareaNameB > wayareaNameA) {
        return -1;
      }
      return 0;
    });

    // Map the data received from backend into what we actually use in the UI
    // Separates backend changes from UI logic
    return wayareas.map(
      (wayarea) =>
        ({
          [WayareaOptionField.NIMIFI]: wayarea.NIMIFI,
          [WayareaOptionField.VAYLAT]: wayarea.VAYLAT,
        }) as WayareaOption
    );
  }

  async function fetchNavigationlineRisk(
    vaylat: number,
    riskSettings: RiskSettings
  ): Promise<GeoPoints<Risk> | undefined> {
    setSpinnerVisibility(true);
    const parameters = toRiskParameters(riskSettings);
    const risks =
      (await post<
        FeatureCollection<Point, BackendRiskResultProperties>,
        BackendRiskSettings
      >(
        `fairway/calculate_risk?vaylat=${encodeURIComponent(vaylat)}`,
        parameters
      )) ?? undefined;

    if (!risks) {
      setSpinnerVisibility(false);
      return undefined;
    }

    const boatHitsChannelBottom = !!risks.features.find(
      (f) => f.properties.draft_is_greater_than_depth
    );

    if (boatHitsChannelBottom) {
      setNotificationStatus({
        severity: 'warning',
        message: t('ShallowChannel'),
        visible: true,
      });
      setSpinnerVisibility(false);
      return undefined;
    }

    // Return results in point order
    risks.features.sort((a, b) => {
      if (a.properties.point_index === b.properties.point_index) return 0;
      return a.properties.point_index < b.properties.point_index ? -1 : 1;
    });

    const result = {
      ...risks,
      features: risks.features.map((f) => ({
        ...f,
        // Map the data received from backend into what we actually use in the UI
        // Separates backend changes from UI logic
        // This is also a good place to rename any weird names to domain specific conventions
        //  or add extra information
        properties: {
          [RiskField.point_index]: RoundNumber(f.properties.point_index),
          [RiskField.GDO_GID]: RoundNumber(f.properties.GDO_GID),
          [RiskField.VAYLAT]: RoundNumber(f.properties.VAYLAT),
          [RiskField.RISK_INDEX_SUM]: RoundNumber(f.properties.RISK_INDEX_SUM),
          [RiskField.RIV_1_channel]: RoundNumber(f.properties.RIV_1_channel),
          [RiskField.RIV_2_bend]: RoundNumber(f.properties.RIV_2_bend),
          [RiskField.RIV_3_s_bend]: RoundNumber(f.properties.RIV_3_s_bend),
          [RiskField.RIV_3_u_bend]: RoundNumber(f.properties.RIV_3_u_bend),
          [RiskField.RIV_4_traffic_complexity]: RoundNumber(
            f.properties.RIV_4_traffic_complexity
          ),
          [RiskField.RIV_5_reduced_visibility]: RoundNumber(
            f.properties.RIV_5_reduced_visibility
          ),
          [RiskField.RIV_6_light_pollution]: RoundNumber(
            f.properties.RIV_6_light_pollution
          ),
          [RiskField.PF_1_channel]: RoundNumber(f.properties.PF_1_channel),
          [RiskField.PF_2_bend]: RoundNumber(f.properties.PF_2_bend),
          [RiskField.PF_3_s_bend]: RoundNumber(f.properties.PF_3_s_bend),
          [RiskField.PF_3_u_bend]: RoundNumber(f.properties.PF_3_u_bend),
          [RiskField.PF_4_traffic_complexity]: RoundNumber(
            f.properties.PF_4_traffic_complexity
          ),
          [RiskField.PF_5_reduced_visibility]: RoundNumber(
            f.properties.PF_5_reduced_visibility
          ),
          [RiskField.PF_6_light_pollution_value]: RoundNumber(
            f.properties.PF_6_light_pollution_value
          ),
          [RiskField.W_atn]: RoundNumber(f.properties.W_atn),
          [RiskField.W_bank_clearance]: RoundNumber(
            f.properties.W_bank_clearance
          ),
          [RiskField.W_bottom_surface]: RoundNumber(
            f.properties.W_bottom_surface
          ),
          [RiskField.W_channel_depth]: RoundNumber(
            f.properties.W_channel_depth
          ),
          [RiskField.W_cross_current]: RoundNumber(
            f.properties.W_cross_current
          ),
          [RiskField.W_longitudinal_current]: RoundNumber(
            f.properties.W_longitudinal_current
          ),
          [RiskField.W_manoeuvrability]: RoundNumber(
            f.properties.W_manoeuvrability
          ),
          [RiskField.W_speed]: RoundNumber(f.properties.W_speed),
          [RiskField.W_wave_height]: RoundNumber(f.properties.W_wave_height),
          [RiskField.W_wind]: RoundNumber(f.properties.W_wind),
          [RiskField.bend_angle]: RoundNumber(f.properties.bend_angle),
          [RiskField.bend_radius]: RoundNumber(f.properties.bend_radius),
          [RiskField.bend_S_length]: RoundNumber(f.properties.bend_S_length),
          [RiskField.bend_U_length]: RoundNumber(f.properties.bend_U_length),
          [RiskField.BSI]: RoundNumber(f.properties.BSI),
          [RiskField.channel_depth_value]: RoundNumber(
            f.properties.channel_depth_value
          ),
          [RiskField.PF_bend1]: RoundNumber(f.properties.PF_bend1),
          [RiskField.PF_bend2]: RoundNumber(f.properties.PF_bend2),
          [RiskField.W_channel]: RoundNumber(f.properties.W_channel),
        } as Risk,
      })),
    };

    setSpinnerVisibility(false);
    return result;
  }

  async function fetchNavigationlineChannel(
    vaylat: number
  ): Promise<GeoPolygons<Channel> | undefined> {
    setSpinnerVisibility(true);
    const channel_area = await get<
      FeatureCollection<
        Polygon,
        {
          readonly GDO_GID: number;
          readonly VAYLAT: number;
        }
      >,
      undefined
    >(`wayarea?vaylat=${encodeURIComponent(vaylat)}`);

    if (!channel_area) {
      setSpinnerVisibility(false);
      return undefined;
    }

    const result = {
      ...channel_area,
      features: channel_area.features.map((f) => ({
        ...f,
        // Map the data received from backend into what we actually use in the UI
        // Separates backend changes from UI logic
        properties: {
          [ChannelField.GDO_GID]: f.properties.GDO_GID,
          [ChannelField.VAYLAT]: f.properties.VAYLAT,
        } as Channel,
      })),
    };

    setSpinnerVisibility(false);
    return result;
  }

  async function fetchTest(): Promise<void> {
    await get<BackendTestResult, undefined>('app');
  }

  async function fetchGdoGidsForVaylat(VAYLAT: number): Promise<number[]> {
    const response = await get<
      { readonly GDO_GID: number[] },
      { readonly VAYLAT: number }
    >('gdo_gids_for_vaylat', { VAYLAT });

    return response?.GDO_GID ?? [];
  }

  async function fetchRoutelineNames(): Promise<string[]> {
    const routelines =
      (await get<string[], undefined>('routeline/routeline_names')) ?? [];

    routelines.sort((a, b) => {
      const routelineA = a.toLowerCase();
      const routelineB = b.toLowerCase();
      if (routelineA > routelineB) {
        return 1;
      }
      if (routelineB > routelineA) {
        return -1;
      }
      return 0;
    });

    return routelines;
  }

  async function fetchRoutelineRisk(
    routename: string,
    riskSettings: RiskSettings
  ): Promise<GeoPoints<{}> | undefined> {
    const parameters = toRiskParameters(riskSettings);
    const risks =
      (await post<
        FeatureCollection<Point, BackendRiskResultProperties>,
        BackendRiskSettings
      >(
        `routeline/calculate_risk?routename=${encodeURIComponent(routename)}`,
        parameters
      )) ?? undefined;

    // Arranges points in order, which adds curves to the top of the map
    risks?.features.sort((a, b) => {
      if (a.properties.bend_radius && !b.properties.bend_radius) {
        return 1;
      } else if (!a.properties.bend_radius && b.properties.bend_radius) {
        return -1;
      } else {
        return 0;
      }
    });

    // TODO: Return let the place that uses this
    //  store them into context and display them
    return undefined;
  }

  async function fetchRoutelineChannel(
    routename: string,
    boatDraft: number
  ): Promise<GeoPolygons<{}> | undefined> {
    const channel = get<
      FeatureCollection<
        Polygon,
        {
          readonly haraus_syv: number;
        }
      >,
      undefined
    >(
      `routeline/wayarea_polygons?routename=${encodeURIComponent(
        routename
      )}&draft=${encodeURIComponent(boatDraft)}`
    );

    // TODO: Return and let the place that uses this
    //  store them into context and display them
    return undefined;
  }

  async function refreshMainPage() {
    setSpinnerVisibility(true);
    updateDefaultShips(await fetchAllDefaultShips());
    updateWayareaNames(await fetchWayareaNames());
    setSpinnerVisibility(false);
  }

  async function calculateRisks() {
    const selected = riskSettings.channel.selected_channel;
    if (!selected) return false;
    setSpinnerVisibility(true);
    const channel = await fetchNavigationlineChannel(selected.VAYLAT);
    const risk = await fetchNavigationlineRisk(selected.VAYLAT, riskSettings);
    setSpinnerVisibility(false);

    if (!channel || !risk) {
      // Error message(s) should've already been shown
      setChannelGeometry(undefined);
      setRiskGeometry(undefined);
      return;
    }

    setNotificationStatus({
      severity: 'success',
      message: t('RiskCalculated', {
        name: GetWayareOptionNameString(selected),
      }),
      visible: true,
    });
    setChannelGeometry(channel);
    setRiskGeometry(risk);
    // Open results tab if we calculated the risks
    // For now the tab should just be known to be this from the main menu component
    // It is left this ugly for now to save development time
    setMainTab(2);
    // Also clear the selected risk point
    selectRiskPointIndex(undefined);
  }

  return {
    refreshMainPage,
    calculateRisks,
  };
}
