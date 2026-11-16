import { Divider, Grid } from '@mui/material';
import { useWayarea } from '../../../../contexts/WayareaContext/WayareaContext.tsx';
import { Wayarea } from '../../../../types/Wayarea.ts';
import CustomAutoComplete from '../../../../components/CustomAutoComplete/CustomAutoComplete.tsx';
import CustomNumber from '../../../../components/CustomNumber/CustomNumber.tsx';
import CustomSelect from '../../../../components/CustomSelect/CustomSelect.tsx';
import { CustomSwitch } from '../../../../components/CustomSwitch/CustomSwitch.tsx';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { CalculationInterval } from '../../../../types/CalculationInterval.ts';
import { useTranslation } from 'react-i18next';
import { useTypes } from '../../../../types/useTypes.tsx';
import { ChannelLanes } from '../../../../types/ChannelLanes.ts';
import { ChannelType } from '../../../../types/ChannelType.ts';
import { ChannelBottom } from '../../../../types/ChannelBottom.ts';
import { ChannelEdge } from '../../../../types/ChannelEdge.ts';
import { ChannelAids } from '../../../../types/ChannelAids.ts';
import { ChannelLightPollution } from '../../../../types/ChannelLightPollution.ts';
import { ChannelTrafficVolume } from '../../../../types/ChannelTrafficVolume.ts';
import { ChannelTrafficComplexity } from '../../../../types/ChannelTrafficComplexity.ts';

export default function ChannelTab() {
  const { t } = useTranslation('channelTab');
  const {
    CalculationIntervalToString,
    ChannelAidsToString,
    ChannelBottomToString,
    ChannelEdgeToString,
    ChannelLanesToString,
    ChannelLightPollutionToString,
    ChannelTrafficComplexityToString,
    ChannelTrafficVolumeToString,
    ChannelTypeToString,
    WayareaNameToString,
    type,
  } = useTypes();
  const { wayareaNames } = useWayarea();
  const {
    calculationInterval,
    useChannelMinimumWidth,
    channel,
    setChannelSettings,
    setUseChannelMinimumWidth,
    setCalculationInterval,
  } = useRiskSettings();

  return (
    <Grid container spacing={1}>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={6}>
        <CustomAutoComplete<Wayarea>
          id="vayla"
          title={t('SelectChannel')}
          options={wayareaNames}
          selected={channel.selected_channel}
          getLabel={WayareaNameToString}
          setSelected={(item) =>
            setChannelSettings({ ...channel, selected_channel: item })
          }
          toolTip={
            channel.selected_channel ? '' : t('SelectChannelNoSelection')
          }
        />
      </Grid>
      <Grid size={6} sx={{ padding: 1 }}>
        <CustomSelect<CalculationInterval>
          id="calculation_interval"
          label={type('CalculationIntervalTitle')}
          value={calculationInterval}
          onChange={(interval) => {
            if (!interval) return;
            setCalculationInterval(interval);
          }}
          options={Object.values(CalculationInterval)
            .filter((value) => typeof value === 'number')
            .map((interval: number) => ({
              label: CalculationIntervalToString(interval),
              value: interval,
            }))}
        />
      </Grid>
      <Grid size={12} sx={{ padding: 1 }}>
        <CustomSwitch
          id="use-min-width"
          label={t('ChannelMinimumWidthSwitch')}
          checked={useChannelMinimumWidth}
          onChange={setUseChannelMinimumWidth}
        />
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText
          label={t('ChannelStructureTitle')}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelLanes>
          id="channel-lanes"
          label={type('ChannelLanesTitle')}
          value={channel.number_of_lanes}
          onChange={(selected) => {
            if (!selected) return;
            setChannelSettings({
              ...channel,
              number_of_lanes: selected as number,
            });
          }}
          options={[
            {
              value: ChannelLanes.TWO_WAY,
              label: ChannelLanesToString(ChannelLanes.TWO_WAY),
            },
            {
              value: ChannelLanes.ONE_WAY,
              label: ChannelLanesToString(ChannelLanes.ONE_WAY),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelType>
          id="channel-type"
          label={type('ChannelTypeTitle')}
          value={channel.type}
          onChange={() => {}}
          options={[
            {
              value: ChannelType.INNER,
              label: ChannelTypeToString(ChannelType.INNER),
            },
            {
              value: ChannelType.OUTER,
              label: ChannelTypeToString(ChannelType.OUTER),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelBottom>
          id="channel-bottom"
          label={type('ChannelBottomTitle')}
          value={channel.bottom_surface}
          onChange={() => {}}
          options={[
            {
              value: ChannelBottom.SMOOTH,
              label: ChannelBottomToString(ChannelBottom.SMOOTH),
            },
            {
              value: ChannelBottom.ROUGH,
              label: ChannelBottomToString(ChannelBottom.ROUGH),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelEdge>
          id="channel-edge"
          label={type('ChannelEdgeTitle')}
          value={channel.channel_edge}
          onChange={() => {}}
          options={[
            {
              value: ChannelEdge.GENTLE,
              label: ChannelEdgeToString(ChannelEdge.GENTLE),
            },
            {
              value: ChannelEdge.SLOPING,
              label: ChannelEdgeToString(ChannelEdge.SLOPING),
            },
            {
              value: ChannelEdge.STEEP,
              label: ChannelEdgeToString(ChannelEdge.STEEP),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelAids>
          id="navigation-aids"
          label={type('ChannelAidsTitle')}
          value={channel.aids_to_navigation}
          onChange={() => {}}
          options={[
            {
              value: ChannelAids.EXCELLENT,
              label: ChannelAidsToString(ChannelAids.EXCELLENT),
            },
            {
              value: ChannelAids.GOOD,
              label: ChannelAidsToString(ChannelAids.GOOD),
            },
            {
              value: ChannelAids.MODERATE,
              label: ChannelAidsToString(ChannelAids.MODERATE),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText
          label={t('ChannelVisiblityTitle')}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={6}>
        <CustomNumber
          id="navline-visibility"
          label={type('ChannelVisibilityTitle')}
          value={channel.visibility}
          setValue={(visibility) => {
            if (!visibility) return;
            setChannelSettings({
              ...channel,
              visibility,
            });
          }}
          step={0.1}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelLightPollution>
          id="light-pollution"
          label={type('ChannelLightPollutionTitle')}
          value={channel.light_pollution}
          onChange={() => {}}
          options={[
            {
              value: ChannelLightPollution.NEGLIGIBLE,
              label: ChannelLightPollutionToString(
                ChannelLightPollution.NEGLIGIBLE
              ),
            },
            {
              value: ChannelLightPollution.LOW,
              label: ChannelLightPollutionToString(ChannelLightPollution.LOW),
            },
            {
              value: ChannelLightPollution.MODERATE,
              label: ChannelLightPollutionToString(
                ChannelLightPollution.MODERATE
              ),
            },
            {
              value: ChannelLightPollution.HEAVY,
              label: ChannelLightPollutionToString(ChannelLightPollution.HEAVY),
            },
            {
              value: ChannelLightPollution.VERY_HEAVY,
              label: ChannelLightPollutionToString(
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
        <CustomText
          label={t('ChannelTrafficTitle')}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelTrafficVolume>
          id="traffic-volume"
          label={type('ChannelTrafficVolumeTitle')}
          value={channel.traffic_volume}
          onChange={() => {}}
          options={[
            {
              value: ChannelTrafficVolume.NEGLIGIBLE,
              label: ChannelTrafficVolumeToString(
                ChannelTrafficVolume.NEGLIGIBLE
              ),
            },
            {
              value: ChannelTrafficVolume.LOW,
              label: ChannelTrafficVolumeToString(ChannelTrafficVolume.LOW),
            },
            {
              value: ChannelTrafficVolume.MODERATE,
              label: ChannelTrafficVolumeToString(
                ChannelTrafficVolume.MODERATE
              ),
            },
            {
              value: ChannelTrafficVolume.HEAVY,
              label: ChannelTrafficVolumeToString(ChannelTrafficVolume.HEAVY),
            },
            {
              value: ChannelTrafficVolume.VERY_HEAVY,
              label: ChannelTrafficVolumeToString(
                ChannelTrafficVolume.VERY_HEAVY
              ),
            },
          ]}
        />
      </Grid>
      <Grid size={6}>
        <CustomSelect<ChannelTrafficComplexity>
          id="traffic-complexity"
          label={type('ChannelTrafficComplexityTitle')}
          value={channel.traffic_complexity}
          onChange={() => {}}
          options={[
            {
              value: ChannelTrafficComplexity.NEGLIGIBLE,
              label: ChannelTrafficComplexityToString(
                ChannelTrafficComplexity.NEGLIGIBLE
              ),
            },
            {
              value: ChannelTrafficComplexity.LOW,
              label: ChannelTrafficComplexityToString(
                ChannelTrafficComplexity.LOW
              ),
            },
            {
              value: ChannelTrafficComplexity.MODERATE,
              label: ChannelTrafficComplexityToString(
                ChannelTrafficComplexity.MODERATE
              ),
            },
            {
              value: ChannelTrafficComplexity.HIGH,
              label: ChannelTrafficComplexityToString(
                ChannelTrafficComplexity.HIGH
              ),
            },
            {
              value: ChannelTrafficComplexity.VERY_HIGH,
              label: ChannelTrafficComplexityToString(
                ChannelTrafficComplexity.VERY_HIGH
              ),
            },
          ]}
        />
      </Grid>
    </Grid>
  );
}
