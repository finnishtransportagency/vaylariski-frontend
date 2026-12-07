import { Trans } from 'react-i18next';

import { Change } from '../../../services/BrowserStorage/Change.ts';
import { ChannelSettingsField } from './ChannelSettings.ts';
import { useChannelAids } from '../../values/ChannelAids/useChannelAids.ts';
import { useChannelBottom } from '../../values/ChannelBottom/useChannelBottom.ts';
import { useChannelEdge } from '../../values/ChannelEdge/useChannelEdge.ts';
import { useChannelLanes } from '../../values/ChannelLanes/useChannelLanes.ts';
import { useChannelLightPollution } from '../../values/ChannelLightPollution/useChannelLightPollution.ts';
import { useChannelTrafficComplexity } from '../../values/ChannelTrafficComplexity/useChannelTrafficComplexity.ts';
import { useChannelTrafficVolume } from '../../values/ChannelTrafficVolume/useChannelTrafficVolume.ts';
import { useChannelType } from '../../values/ChannelType/useChannelType.ts';
import { useNumber } from '../../values/Number/useNumber.ts';
import { useOptional } from '../../values/Optional/useOptional.ts';
import { useWayareaOption } from '../../results/WayareaOption/useWayareaOption.tsx';

export function useChannelSettings() {
  const { GetOptionalValue } = useOptional();
  const { GetWayareOptionName } = useWayareaOption();
  const { GetChannelLanesValue } = useChannelLanes();
  const { GetChannelTypeValue } = useChannelType();
  const { GetChannelBottomValue } = useChannelBottom();
  const { GetChannelEdgeValue } = useChannelEdge();
  const { GetChannelAidsValue } = useChannelAids();
  const { GetNumberValue } = useNumber();
  const { GetChannelLightPollutionValue } = useChannelLightPollution();
  const { GetChannelTrafficVolumeValue } = useChannelTrafficVolume();
  const { GetChannelTrafficComplexityValue } = useChannelTrafficComplexity();

  function GetChannelSettingsLabel(columnKey: ChannelSettingsField) {
    return <Trans ns="types" i18nKey={`ChannelSettings.${columnKey}`} />;
  }

  function GetChannelSettingsChanges(): Change[] {
    return [
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.selected_channel),
        value: (s) =>
          GetOptionalValue(GetWayareOptionName, s.channel.selected_channel),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.number_of_lanes),
        value: (s) => GetChannelLanesValue(s.channel.number_of_lanes),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.type),
        value: (s) => GetChannelTypeValue(s.channel.type),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.bottom_surface),
        value: (s) => GetChannelBottomValue(s.channel.bottom_surface),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.channel_edge),
        value: (s) => GetChannelEdgeValue(s.channel.channel_edge),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.aids_to_navigation),
        value: (s) => GetChannelAidsValue(s.channel.aids_to_navigation),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.visibility),
        value: (s) => GetNumberValue(s.channel.visibility),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.light_pollution),
        value: (s) => GetChannelLightPollutionValue(s.channel.light_pollution),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.traffic_volume),
        value: (s) => GetChannelTrafficVolumeValue(s.channel.traffic_volume),
      },
      {
        name: GetChannelSettingsLabel(ChannelSettingsField.traffic_complexity),
        value: (s) =>
          GetChannelTrafficComplexityValue(s.channel.traffic_complexity),
      },
    ];
  }

  return { GetChannelSettingsLabel, GetChannelSettingsChanges };
}
