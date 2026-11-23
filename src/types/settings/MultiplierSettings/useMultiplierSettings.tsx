import { Trans } from 'react-i18next';

import { BoatSpeed } from '../../values/BoatSpeed/BoatSpeed.ts';
import { Change } from '../../../services/BrowserStorage/Change.ts';
import { ChannelDepth } from '../../values/ChannelDepth/ChannelDepth.ts';
import { ChannelEdge } from '../../values/ChannelEdge/ChannelEdge.ts';
import { ChannelType } from '../../values/ChannelType/ChannelType.ts';
import { MultiplierSettingField } from './MultiplierSettings.ts';
import { WindSpeed } from '../../values/WindSpeed/WindSpeed.ts';
import { useBoatSpeedAndChannelEdge } from '../../values/BoatSpeedAndChannelEdge/useBoatSpeedAndChannelEdge.ts';
import { useBoatSpeedAndWindSpeed } from '../../values/BoatSpeedAndWindSpeed/useBoatSpeedAndWindSpeed.ts';
import { useChannelTypeAndChannelDepth } from '../../values/ChannelTypeAndChannelDepth/useChannelTypeAndChannelDepth.ts';
import { useNumber } from '../../values/Number/useNumber.ts';
import { useWeightFactors } from '../WeightFactors/useWeightFactors.tsx';

export function useMultiplierSettings() {
  const { GetNumberValue } = useNumber();
  const { GetWeightFactorsChanges } = useWeightFactors();
  const { GetBoatSpeedAndChannelEdgeLabel } = useBoatSpeedAndChannelEdge();
  const { GetChannelTypeAndChannelDepthLabel } =
    useChannelTypeAndChannelDepth();
  const { GetBoatSpeedAndWindSpeedLabel } = useBoatSpeedAndWindSpeed();

  function GetMultiplierSettingsLabel(columnKey: MultiplierSettingField) {
    return <Trans ns="types" i18nKey={`MultiplierSettings.${columnKey}`} />;
  }

  function GetMultiplierSettingsChanges(): Change[] {
    return [
      ...GetWeightFactorsChanges(),
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.SLOW,
          ChannelEdge.GENTLE
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.slow.gentle_slope),
      },
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.MODERATE,
          ChannelEdge.GENTLE
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.moderate.gentle_slope),
      },
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.FAST,
          ChannelEdge.GENTLE
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.fast.gentle_slope),
      },
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.SLOW,
          ChannelEdge.SLOPING
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.slow.sloping_edges),
      },
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.MODERATE,
          ChannelEdge.SLOPING
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.moderate.sloping_edges),
      },
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.FAST,
          ChannelEdge.SLOPING
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.fast.sloping_edges),
      },
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.SLOW,
          ChannelEdge.STEEP
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.slow.steep_and_hard),
      },
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.MODERATE,
          ChannelEdge.STEEP
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.moderate.steep_and_hard),
      },
      {
        name: GetBoatSpeedAndChannelEdgeLabel(
          BoatSpeed.FAST,
          ChannelEdge.STEEP
        ),
        value: (s) =>
          GetNumberValue(s.multipliers.channel_edge.fast.steep_and_hard),
      },
      {
        name: GetChannelTypeAndChannelDepthLabel(
          ChannelType.INNER,
          ChannelDepth.deep
        ),
        value: (s) => GetNumberValue(s.multipliers.channel_depth.inner.deep),
      },
      {
        name: GetChannelTypeAndChannelDepthLabel(
          ChannelType.INNER,
          ChannelDepth.medium
        ),
        value: (s) => GetNumberValue(s.multipliers.channel_depth.inner.medium),
      },
      {
        name: GetChannelTypeAndChannelDepthLabel(
          ChannelType.INNER,
          ChannelDepth.shallow
        ),
        value: (s) => GetNumberValue(s.multipliers.channel_depth.inner.shallow),
      },
      {
        name: GetChannelTypeAndChannelDepthLabel(
          ChannelType.OUTER,
          ChannelDepth.deep
        ),
        value: (s) => GetNumberValue(s.multipliers.channel_depth.outer.deep),
      },
      {
        name: GetChannelTypeAndChannelDepthLabel(
          ChannelType.OUTER,
          ChannelDepth.medium
        ),
        value: (s) => GetNumberValue(s.multipliers.channel_depth.outer.medium),
      },
      {
        name: GetChannelTypeAndChannelDepthLabel(
          ChannelType.OUTER,
          ChannelDepth.shallow
        ),
        value: (s) => GetNumberValue(s.multipliers.channel_depth.outer.shallow),
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(BoatSpeed.SLOW, WindSpeed.MILD),
        value: (s) => s.multipliers.wind_speed.slow.mild,
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(BoatSpeed.MODERATE, WindSpeed.MILD),
        value: (s) => s.multipliers.wind_speed.moderate.mild,
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(BoatSpeed.FAST, WindSpeed.MILD),
        value: (s) => s.multipliers.wind_speed.fast.mild,
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(BoatSpeed.SLOW, WindSpeed.MODERATE),
        value: (s) => s.multipliers.wind_speed.slow.moderate,
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(
          BoatSpeed.MODERATE,
          WindSpeed.MODERATE
        ),
        value: (s) => s.multipliers.wind_speed.moderate.moderate,
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(BoatSpeed.FAST, WindSpeed.MODERATE),
        value: (s) => s.multipliers.wind_speed.fast.moderate,
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(BoatSpeed.SLOW, WindSpeed.STRONG),
        value: (s) => s.multipliers.wind_speed.slow.strong,
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(
          BoatSpeed.MODERATE,
          WindSpeed.STRONG
        ),
        value: (s) => s.multipliers.wind_speed.moderate.strong,
      },
      {
        name: GetBoatSpeedAndWindSpeedLabel(BoatSpeed.FAST, WindSpeed.STRONG),
        value: (s) => s.multipliers.wind_speed.fast.strong,
      },
    ];
  }

  return { GetMultiplierSettingsLabel, GetMultiplierSettingsChanges };
}
