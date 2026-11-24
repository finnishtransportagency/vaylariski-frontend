import { Divider, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

import CustomAutoComplete from '../../../../components/CustomAutoComplete/CustomAutoComplete.tsx';
import CustomNumber from '../../../../components/CustomNumber/CustomNumber.tsx';
import CustomSelect from '../../../../components/CustomSelect/CustomSelect.tsx';
import { CalculationInterval } from '../../../../types/values/CalculationInterval/CalculationInterval.ts';
import { ChannelAids } from '../../../../types/values/ChannelAids/ChannelAids.ts';
import { ChannelBottom } from '../../../../types/values/ChannelBottom/ChannelBottom.ts';
import { ChannelEdge } from '../../../../types/values/ChannelEdge/ChannelEdge.ts';
import { ChannelLanes } from '../../../../types/values/ChannelLanes/ChannelLanes.ts';
import { ChannelLightPollution } from '../../../../types/values/ChannelLightPollution/ChannelLightPollution.ts';
import { ChannelSettingsField } from '../../../../types/settings/ChannelSettings/ChannelSettings.ts';
import { ChannelTrafficComplexity } from '../../../../types/values/ChannelTrafficComplexity/ChannelTrafficComplexity.ts';
import { ChannelTrafficVolume } from '../../../../types/values/ChannelTrafficVolume/ChannelTrafficVolume.ts';
import { ChannelType } from '../../../../types/values/ChannelType/ChannelType.ts';
import { CustomSwitch } from '../../../../components/CustomSwitch/CustomSwitch.tsx';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { RiskSettingsField } from '../../../../types/settings/RiskSettings/RiskSettings.ts';
import { WayareaOption } from '../../../../types/results/WayareaOption/WayareaOption.ts';
import { useCalculationInterval } from '../../../../types/values/CalculationInterval/useCalculationInterval.ts';
import { useChannelAids } from '../../../../types/values/ChannelAids/useChannelAids.ts';
import { useChannelBottom } from '../../../../types/values/ChannelBottom/useChannelBottom.ts';
import { useChannelEdge } from '../../../../types/values/ChannelEdge/useChannelEdge.ts';
import { useChannelLanes } from '../../../../types/values/ChannelLanes/useChannelLanes.ts';
import { useChannelLightPollution } from '../../../../types/values/ChannelLightPollution/useChannelLightPollution.ts';
import { useChannelSettings } from '../../../../types/settings/ChannelSettings/useChannelSettings.tsx';
import { useChannelTrafficComplexity } from '../../../../types/values/ChannelTrafficComplexity/useChannelTrafficComplexity.ts';
import { useChannelTrafficVolume } from '../../../../types/values/ChannelTrafficVolume/useChannelTrafficVolume.ts';
import { useChannelType } from '../../../../types/values/ChannelType/useChannelType.ts';
import { useOptional } from '../../../../types/values/Optional/useOptional.ts';
import { useRiskSettings as useRiskSettingsType } from '../../../../types/settings/RiskSettings/useRiskSettings.tsx';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { useWayarea } from '../../../../contexts/WayareaContext/WayareaContext.tsx';
import { useWayareaOption } from '../../../../types/results/WayareaOption/useWayareaOption.tsx';

export default function ChannelTab() {
  const { t } = useTranslation('channelTab');

  const { wayareaNames } = useWayarea();
  const {
    calculationInterval,
    useChannelMinimumWidth,
    channel,
    setChannelSettings,
    setUseChannelMinimumWidth,
    setCalculationInterval,
  } = useRiskSettings();
  const { GetOptionalValue } = useOptional();
  const { GetWayareOptionNameString } = useWayareaOption();
  const { GetCalculationIntervalValue } = useCalculationInterval();
  const { GetRiskSettingsLabel } = useRiskSettingsType();
  const { GetChannelSettingsLabel } = useChannelSettings();
  const { GetChannelLanesValue } = useChannelLanes();
  const { GetChannelTypeValue } = useChannelType();
  const { GetChannelBottomValue } = useChannelBottom();
  const { GetChannelEdgeValue } = useChannelEdge();
  const { GetChannelAidsValue } = useChannelAids();
  const { GetChannelLightPollutionValue } = useChannelLightPollution();
  const { GetChannelTrafficVolumeValue } = useChannelTrafficVolume();
  const { GetChannelTrafficComplexityValue } = useChannelTrafficComplexity();

  return (
    <Grid container spacing={'0.5rem'}>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={6}>
        <CustomAutoComplete<WayareaOption>
          id="vayla"
          title={t('SelectChannel')}
          options={wayareaNames}
          selected={channel.selected_channel}
          getLabel={(val) => GetOptionalValue(GetWayareOptionNameString, val)}
          getValue={(val) => GetOptionalValue(GetWayareOptionNameString, val)}
          setSelected={(item) =>
            setChannelSettings({ ...channel, selected_channel: item })
          }
          error={typeof channel.selected_channel === 'undefined'}
          helperText={t('SelectChannelNone')}
        />
      </Grid>
      <Grid size={6} sx={{ padding: 1 }}>
        <CustomSelect<CalculationInterval>
          id="calculation_interval"
          label={GetRiskSettingsLabel(RiskSettingsField.calculationInterval)}
          value={calculationInterval}
          onChange={(interval) =>
            !!interval && setCalculationInterval(interval)
          }
          options={Object.values(CalculationInterval)
            .filter((value) => typeof value === 'number')
            .map((interval: number) => ({
              label: GetCalculationIntervalValue(interval),
              value: interval,
            }))}
        />
      </Grid>
      <Grid size={12} sx={{ padding: 1 }}>
        <CustomSwitch
          id="use-min-width"
          label={GetRiskSettingsLabel(RiskSettingsField.useChannelMinimumWidth)}
          checked={useChannelMinimumWidth}
          onChange={setUseChannelMinimumWidth}
        />
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText style="big" textAlign="center">
          {t('ChannelStructureTitle')}
        </CustomText>
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelLanes>
          id="channel-lanes"
          label={GetChannelSettingsLabel(ChannelSettingsField.number_of_lanes)}
          value={channel.number_of_lanes}
          onChange={(number_of_lanes) =>
            !!number_of_lanes &&
            setChannelSettings({ ...channel, number_of_lanes })
          }
          options={[
            {
              value: ChannelLanes.TWO_WAY,
              label: GetChannelLanesValue(ChannelLanes.TWO_WAY),
            },
            {
              value: ChannelLanes.ONE_WAY,
              label: GetChannelLanesValue(ChannelLanes.ONE_WAY),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelType>
          id="channel-type"
          label={GetChannelSettingsLabel(ChannelSettingsField.type)}
          value={channel.type}
          onChange={(type) =>
            !!type && setChannelSettings({ ...channel, type })
          }
          options={[
            {
              value: ChannelType.INNER,
              label: GetChannelTypeValue(ChannelType.INNER),
            },
            {
              value: ChannelType.OUTER,
              label: GetChannelTypeValue(ChannelType.OUTER),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelBottom>
          id="channel-bottom"
          label={GetChannelSettingsLabel(ChannelSettingsField.bottom_surface)}
          value={channel.bottom_surface}
          onChange={(bottom_surface) =>
            !!bottom_surface &&
            setChannelSettings({ ...channel, bottom_surface })
          }
          options={[
            {
              value: ChannelBottom.SMOOTH,
              label: GetChannelBottomValue(ChannelBottom.SMOOTH),
            },
            {
              value: ChannelBottom.ROUGH,
              label: GetChannelBottomValue(ChannelBottom.ROUGH),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelEdge>
          id="channel-edge"
          label={GetChannelSettingsLabel(ChannelSettingsField.channel_edge)}
          value={channel.channel_edge}
          onChange={(channel_edge) =>
            !!channel_edge && setChannelSettings({ ...channel, channel_edge })
          }
          options={[
            {
              value: ChannelEdge.GENTLE,
              label: GetChannelEdgeValue(ChannelEdge.GENTLE),
            },
            {
              value: ChannelEdge.SLOPING,
              label: GetChannelEdgeValue(ChannelEdge.SLOPING),
            },
            {
              value: ChannelEdge.STEEP,
              label: GetChannelEdgeValue(ChannelEdge.STEEP),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelAids>
          id="navigation-aids"
          label={GetChannelSettingsLabel(
            ChannelSettingsField.aids_to_navigation
          )}
          value={channel.aids_to_navigation}
          onChange={(aids_to_navigation) =>
            !!aids_to_navigation &&
            setChannelSettings({ ...channel, aids_to_navigation })
          }
          options={[
            {
              value: ChannelAids.EXCELLENT,
              label: GetChannelAidsValue(ChannelAids.EXCELLENT),
            },
            {
              value: ChannelAids.GOOD,
              label: GetChannelAidsValue(ChannelAids.GOOD),
            },
            {
              value: ChannelAids.MODERATE,
              label: GetChannelAidsValue(ChannelAids.MODERATE),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText style="big" textAlign="center">
          {t('ChannelVisiblityTitle')}
        </CustomText>
      </Grid>
      <Grid size={6}>
        <CustomNumber
          id="navline-visibility"
          label={GetChannelSettingsLabel(ChannelSettingsField.visibility)}
          value={channel.visibility}
          setValue={(visibility) =>
            setChannelSettings({
              ...channel,
              visibility: visibility ?? 0,
            })
          }
          minValue={0}
          step={0.1}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelLightPollution>
          id="light-pollution"
          label={GetChannelSettingsLabel(ChannelSettingsField.light_pollution)}
          value={channel.light_pollution}
          onChange={(light_pollution) =>
            !!light_pollution &&
            setChannelSettings({ ...channel, light_pollution })
          }
          options={[
            {
              value: ChannelLightPollution.NEGLIGIBLE,
              label: GetChannelLightPollutionValue(
                ChannelLightPollution.NEGLIGIBLE
              ),
            },
            {
              value: ChannelLightPollution.LOW,
              label: GetChannelLightPollutionValue(ChannelLightPollution.LOW),
            },
            {
              value: ChannelLightPollution.MODERATE,
              label: GetChannelLightPollutionValue(
                ChannelLightPollution.MODERATE
              ),
            },
            {
              value: ChannelLightPollution.HEAVY,
              label: GetChannelLightPollutionValue(ChannelLightPollution.HEAVY),
            },
            {
              value: ChannelLightPollution.VERY_HEAVY,
              label: GetChannelLightPollutionValue(
                ChannelLightPollution.VERY_HEAVY
              ),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText style="big" textAlign="center">
          {t('ChannelTrafficTitle')}
        </CustomText>
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelTrafficVolume>
          id="traffic-volume"
          label={GetChannelSettingsLabel(ChannelSettingsField.traffic_volume)}
          value={channel.traffic_volume}
          onChange={(traffic_volume) =>
            !!traffic_volume &&
            setChannelSettings({ ...channel, traffic_volume })
          }
          options={[
            {
              value: ChannelTrafficVolume.NEGLIGIBLE,
              label: GetChannelTrafficVolumeValue(
                ChannelTrafficVolume.NEGLIGIBLE
              ),
            },
            {
              value: ChannelTrafficVolume.LOW,
              label: GetChannelTrafficVolumeValue(ChannelTrafficVolume.LOW),
            },
            {
              value: ChannelTrafficVolume.MODERATE,
              label: GetChannelTrafficVolumeValue(
                ChannelTrafficVolume.MODERATE
              ),
            },
            {
              value: ChannelTrafficVolume.HEAVY,
              label: GetChannelTrafficVolumeValue(ChannelTrafficVolume.HEAVY),
            },
            {
              value: ChannelTrafficVolume.VERY_HEAVY,
              label: GetChannelTrafficVolumeValue(
                ChannelTrafficVolume.VERY_HEAVY
              ),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelTrafficComplexity>
          id="traffic-complexity"
          label={GetChannelSettingsLabel(
            ChannelSettingsField.traffic_complexity
          )}
          value={channel.traffic_complexity}
          onChange={(traffic_complexity) =>
            !!traffic_complexity &&
            setChannelSettings({ ...channel, traffic_complexity })
          }
          options={[
            {
              value: ChannelTrafficComplexity.NEGLIGIBLE,
              label: GetChannelTrafficComplexityValue(
                ChannelTrafficComplexity.NEGLIGIBLE
              ),
            },
            {
              value: ChannelTrafficComplexity.LOW,
              label: GetChannelTrafficComplexityValue(
                ChannelTrafficComplexity.LOW
              ),
            },
            {
              value: ChannelTrafficComplexity.MODERATE,
              label: GetChannelTrafficComplexityValue(
                ChannelTrafficComplexity.MODERATE
              ),
            },
            {
              value: ChannelTrafficComplexity.HIGH,
              label: GetChannelTrafficComplexityValue(
                ChannelTrafficComplexity.HIGH
              ),
            },
            {
              value: ChannelTrafficComplexity.VERY_HIGH,
              label: GetChannelTrafficComplexityValue(
                ChannelTrafficComplexity.VERY_HIGH
              ),
            },
          ]}
        />
      </Grid>
    </Grid>
  );
}
