import { Grid } from '@mui/material';

import CustomSelect from '../../../../components/CustomSelect/CustomSelect.tsx';
import { ChannelType } from '../../../../types/values/ChannelType/ChannelType.ts';
import { CrossCurrent } from '../../../../types/values/CrossCurrent/CrossCurrent.ts';
import { EnvironmentSettingsField } from '../../../../types/settings/EnvironmentSettings/EnvironmentSettings.ts';
import { LongitudinalCurrent } from '../../../../types/values/LongitudinalCurrent/LongitudinalCurrent.ts';
import { WaveHeight } from '../../../../types/values/WaveHeight/WaveHeight.ts';
import { WindSpeed } from '../../../../types/values/WindSpeed/WindSpeed.ts';
import { useCrossCurrent } from '../../../../types/values/CrossCurrent/useCrossCurrent.ts';
import { useEnvironmentSettings } from '../../../../types/settings/EnvironmentSettings/useEnvironmentSettings.tsx';
import { useLongitudinalCurrent } from '../../../../types/values/LongitudinalCurrent/useLongitudinalCurrent.ts';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { useWaveHeight } from '../../../../types/values/WaveHeight/useWaveHeight.ts';
import { useWindSpeed } from '../../../../types/values/WindSpeed/useWindSpeed.ts';

export default function EnvironmentTab() {
  const { channel, environment, setEnvironmentSettings } = useRiskSettings();
  const { GetEnvironmentSettingsLabel } = useEnvironmentSettings();
  const { GetWindSpeedValue } = useWindSpeed();
  const { GetCrossCurrentValue } = useCrossCurrent();
  const { GetLongitudinalCurrentValue } = useLongitudinalCurrent();
  const { GetWaveHeightValue } = useWaveHeight();

  return (
    <Grid container spacing={'0.5rem'}>
      <Grid size={12}>
        <CustomSelect<WindSpeed>
          id="wind-speed"
          label={GetEnvironmentSettingsLabel(
            EnvironmentSettingsField.wind_speed
          )}
          value={environment.wind_speed}
          onChange={(wind_speed) => {
            !!wind_speed &&
              setEnvironmentSettings({ ...environment, wind_speed });
          }}
          options={[
            {
              value: WindSpeed.MILD,
              label: GetWindSpeedValue(WindSpeed.MILD),
            },
            {
              value: WindSpeed.MODERATE,
              label: GetWindSpeedValue(WindSpeed.MODERATE),
            },
            {
              value: WindSpeed.STRONG,
              label: GetWindSpeedValue(WindSpeed.STRONG),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<CrossCurrent>
          id="cross-current"
          label={GetEnvironmentSettingsLabel(
            EnvironmentSettingsField.cross_current
          )}
          value={environment.cross_current}
          onChange={(cross_current) => {
            !!cross_current &&
              setEnvironmentSettings({ ...environment, cross_current });
          }}
          options={
            // Sisäkanavalla ei voi olla voimakasta poikkivirtausta
            channel.type === ChannelType.INNER
              ? [
                  {
                    value: CrossCurrent.NEGLIGIBLE,
                    label: GetCrossCurrentValue(CrossCurrent.NEGLIGIBLE),
                  },
                  {
                    value: CrossCurrent.LOW,
                    label: GetCrossCurrentValue(CrossCurrent.LOW),
                  },
                  {
                    value: CrossCurrent.MODERATE,
                    label: GetCrossCurrentValue(CrossCurrent.MODERATE),
                  },
                ]
              : [
                  {
                    value: CrossCurrent.NEGLIGIBLE,
                    label: GetCrossCurrentValue(CrossCurrent.NEGLIGIBLE),
                  },
                  {
                    value: CrossCurrent.LOW,
                    label: GetCrossCurrentValue(CrossCurrent.LOW),
                  },
                  {
                    value: CrossCurrent.MODERATE,
                    label: GetCrossCurrentValue(CrossCurrent.MODERATE),
                  },
                  {
                    value: CrossCurrent.STRONG,
                    label: GetCrossCurrentValue(CrossCurrent.STRONG),
                  },
                ]
          }
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<LongitudinalCurrent>
          id="longitudinal-current"
          label={GetEnvironmentSettingsLabel(
            EnvironmentSettingsField.longitudinal_current
          )}
          value={environment.longitudinal_current}
          onChange={(longitudinal_current) => {
            !!longitudinal_current &&
              setEnvironmentSettings({ ...environment, longitudinal_current });
          }}
          options={[
            {
              value: LongitudinalCurrent.NEGLIGIBLE,
              label: GetLongitudinalCurrentValue(
                LongitudinalCurrent.NEGLIGIBLE
              ),
            },
            {
              value: LongitudinalCurrent.MODERATE,
              label: GetLongitudinalCurrentValue(LongitudinalCurrent.MODERATE),
            },
            {
              value: LongitudinalCurrent.STRONG,
              label: GetLongitudinalCurrentValue(LongitudinalCurrent.STRONG),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<WaveHeight>
          id="wave-height"
          label={GetEnvironmentSettingsLabel(
            EnvironmentSettingsField.wave_height
          )}
          value={environment.wave_height}
          onChange={(wave_height) => {
            !!wave_height &&
              setEnvironmentSettings({ ...environment, wave_height });
          }}
          options={[
            {
              value: WaveHeight.LOW,
              label: GetWaveHeightValue(WaveHeight.LOW),
            },
            {
              value: WaveHeight.MODERATE,
              label: GetWaveHeightValue(WaveHeight.MODERATE),
            },
            {
              value: WaveHeight.HIGH,
              label: GetWaveHeightValue(WaveHeight.HIGH),
            },
          ]}
        />
      </Grid>
    </Grid>
  );
}
