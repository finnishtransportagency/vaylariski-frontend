import { BackendRiskSettings } from './types/BackendRiskSettings.ts';
import { useSpinner } from '../../contexts/SpinnerContext/SpinnerContext.tsx';
import { BackendTestResult } from './types/BackendTestResult.ts';
import { DefaultShip } from '../../types/DefaultShip.ts';
import useHttp from './http-common.ts';
import { Wayarea } from '../../types/Wayarea.ts';
import { useRiskSettings } from '../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { useDefaultShip } from '../../contexts/BoatContext/BoatContext.tsx';
import { useWayarea } from '../../contexts/WayareaContext/WayareaContext.tsx';
import { RiskSettings } from '../../types/RiskSettings.ts';
import { useRisk } from '../../contexts/RiskContext/RiskContext.tsx';
import { useChannel } from '../../contexts/ChannelContext/ChannelContext.tsx';
import { useNotification } from '../../contexts/NotificationContext/NotificationContext.tsx';
import { useCustomTab } from '../../contexts/CustomTabContext/CustomTabContext.tsx';
import { useUserSelection } from '../../contexts/UserSelectionContext/UserSelectionContext.tsx';
import { useTypes } from '../../types/useTypes.tsx';
import { BackendWayareaResult } from './types/BackendWayareaResult.ts';
import { BackendDefaultShipResult } from './types/BackendDefaultShipResult.ts';
import { FeatureCollection, Point, Polygon } from 'geojson';
import { BackendRiskResultProperties } from './types/BackendRiskResultProperties.ts';
import { GeoPoints, GeoPolygons } from '../../types/GeoJson.ts';
import { WayareaProperties } from '../../types/WayareaProperties.ts';
import { RiskProperties as RiskProperties } from '../../types/RiskProperties.ts';
import { useTranslation } from 'react-i18next';
import { BoatSpeed } from '../../types/BoatSpeed.ts';
import { ChannelEdge } from '../../types/ChannelEdge.ts';
import { ChannelType } from '../../types/ChannelType.ts';
import { WindSpeed } from '../../types/WindSpeed.ts';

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
  const { WayareaNameToString } = useTypes();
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

  async function fetchAllDefaultShips(): Promise<DefaultShip[]> {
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
          VAY_NIMISU: boat.VAY_NIMISU,
          JNRO: boat.JNRO,
          PITUUS: boat.PITUUS,
          LEVEYS: boat.LEVEYS,
          SYVAYS: boat.SYVAYS,
          KOKO: boat.KOKO,
          SELITE: boat.SELITE,
          RUNKO_TKERROIN: boat.RUNKO_TKERROIN,
        }) as DefaultShip
    );
  }

  async function fetchWayareaNames(): Promise<Wayarea[]> {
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
          NIMIFI: wayarea.NIMIFI,
          VAYLAT: wayarea.VAYLAT,
        }) as Wayarea
    );
  }

  async function fetchNavigationlineRisk(
    vaylat: number,
    riskSettings: RiskSettings
  ): Promise<GeoPoints<RiskProperties> | undefined> {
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

    // Return results in point order
    risks?.features.sort((a, b) => {
      if (a.properties.point_index === b.properties.point_index) return 0;
      return a.properties.point_index < b.properties.point_index ? -1 : 1;
    });

    risks?.features.map((f) => ({
      ...f,
      // Map the data received from backend into what we actually use in the UI
      // Separates backend changes from UI logic
      // This is also a good place to rename any weird names to domain specific conventions
      //  or add extra information
      properties: {
        point_index: f.properties.point_index,
        GDO_GID: f.properties.GDO_GID,
        VAYLAT: f.properties.VAYLAT,
        RISK_INDEX_SUM: f.properties.RISK_INDEX_SUM,
        RIV_1_channel: f.properties.RIV_1_channel,
        RIV_2_bend: f.properties.RIV_2_bend,
        RIV_3_s_bend: f.properties.RIV_3_s_bend,
        RIV_3_u_bend: f.properties.RIV_3_u_bend,
        RIV_4_traffic_complexity: f.properties.RIV_4_traffic_complexity,
        RIV_5_reduced_visibility: f.properties.RIV_5_reduced_visibility,
        RIV_6_light_pollution: f.properties.RIV_6_light_pollution,
        PF_1_channel: f.properties.PF_1_channel,
        PF_2_bend: f.properties.PF_2_bend,
        PF_3_s_bend: f.properties.PF_3_s_bend,
        PF_3_u_bend: f.properties.PF_3_u_bend,
        PF_4_traffic_complexity: f.properties.PF_4_traffic_complexity,
        PF_5_reduced_visibility: f.properties.PF_5_reduced_visibility,
        PF_6_light_pollution_value: f.properties.PF_6_light_pollution_value,
        W_atn: f.properties.W_atn,
        W_bank_clearance: f.properties.W_bank_clearance,
        W_bottom_surface: f.properties.W_bottom_surface,
        W_channel_depth: f.properties.W_channel_depth,
        W_cross_current: f.properties.W_cross_current,
        W_longitudinal_current: f.properties.W_longitudinal_current,
        W_manoeuvrability: f.properties.W_manoeuvrability,
        W_speed: f.properties.W_speed,
        W_wave_height: f.properties.W_wave_height,
        W_wind: f.properties.W_wind,
        bend_angle: f.properties.bend_angle,
        bend_radius: f.properties.bend_radius,
        bend_S_length: f.properties.bend_S_length,
        bend_U_length: f.properties.bend_U_length,
        BSI: f.properties.BSI,
        channel_depth_value: f.properties.channel_depth_value,
        MID_POINT: f.properties.MID_POINT,
        PF_bend1: f.properties.PF_bend1,
        PF_bend2: f.properties.PF_bend2,
        W_channel: f.properties.W_channel,
        aids_to_navigation_category: f.properties.aids_to_navigation_category,
        bottom_surface_category: f.properties.bottom_surface_category,
        channel_edge_type: f.properties.channel_edge_type,
        channel_type: f.properties.channel_type,
        cross_current_category: f.properties.cross_current_category,
        longitudinal_current_category:
          f.properties.longitudinal_current_category,
        number_of_lanes: f.properties.number_of_lanes,
        PF_6_light_pollution: f.properties.PF_6_light_pollution,
        PF_traffic_complexity: f.properties.PF_traffic_complexity,
        PF_traffic_value: f.properties.PF_traffic_value,
        PF_traffic_volume: f.properties.PF_traffic_volume,
        vessel_speed_category: f.properties.vessel_speed_category,
        visibility: f.properties.visibility,
        wave_height_category: f.properties.wave_height_category,
        wind_speed_category: f.properties.wind_speed_category,
        draft_is_greater_than_depth: f.properties.draft_is_greater_than_depth,
        ROUTELINE: f.properties.ROUTELINE,
      } as RiskProperties,
    }));

    setSpinnerVisibility(false);
    return risks;
  }

  async function fetchNavigationlineChannel(
    vaylat: number
  ): Promise<GeoPolygons<WayareaProperties> | undefined> {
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

    channel_area?.features.map((f) => ({
      ...f,
      // Map the data received from backend into what we actually use in the UI
      // Separates backend changes from UI logic
      properties: {
        GDO_GID: f.properties.GDO_GID,
        VAYLAT: f.properties.VAYLAT,
      } as WayareaProperties,
    }));

    setSpinnerVisibility(false);
    return channel_area;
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

    const boatHitsChannelBottom = !!risk.features.find(
      (f) => f.properties.draft_is_greater_than_depth
    );

    if (boatHitsChannelBottom) {
      setNotificationStatus({
        severity: 'warning',
        message: t('ShallowChannel'),
        visible: true,
      });
      setChannelGeometry(undefined);
      setRiskGeometry(undefined);
      return;
    }

    setNotificationStatus({
      severity: 'success',
      message: t('RiskCalculated', { name: WayareaNameToString(selected) }),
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
