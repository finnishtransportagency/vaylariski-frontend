import { Grid } from '@mui/material';

import CustomSelect from '../../../../components/CustomSelect/CustomSelect.tsx';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { useTypes } from '../../../../types/useTypes.tsx';
import { WindSpeed } from '../../../../types/WindSpeed.ts';
import { CrossCurrent } from '../../../../types/CrossCurrent.ts';
import { ChannelType } from '../../../../types/ChannelType.ts';
import { LongitudinalCurrent } from '../../../../types/LongitudinalCurrent.ts';
import { WaveHeight } from '../../../../types/WaveHeight.ts';

export default function EnvironmentTab() {
  const { channel, environment } = useRiskSettings();
  const {
    type,
    WindSpeedToString,
    CrossCurrentToString,
    LongitudinalCurrentToString,
    WaveHeightToString,
  } = useTypes();

  return (
    <Grid container spacing={1}>
      <Grid size={12}>
        <CustomSelect<WindSpeed>
          id="wind-speed"
          label={type('WindSpeedTitle')}
          value={environment.wind_speed}
          onChange={() => {}}
          options={[
            {
              value: WindSpeed.MILD,
              label: WindSpeedToString(WindSpeed.MILD),
            },
            {
              value: WindSpeed.MODERATE,
              label: WindSpeedToString(WindSpeed.MODERATE),
            },
            {
              value: WindSpeed.STRONG,
              label: WindSpeedToString(WindSpeed.STRONG),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<CrossCurrent>
          id="cross-current"
          label={type('CrossCurrentTitle')}
          value={environment.cross_current}
          onChange={() => {}}
          options={
            // Sisäkanavalla ei voi olla voimakasta poikkivirtausta
            channel.type === ChannelType.INNER
              ? [
                  {
                    value: CrossCurrent.NEGLIGIBLE,
                    label: CrossCurrentToString(CrossCurrent.NEGLIGIBLE),
                  },
                  {
                    value: CrossCurrent.LOW,
                    label: CrossCurrentToString(CrossCurrent.LOW),
                  },
                  {
                    value: CrossCurrent.MODERATE,
                    label: CrossCurrentToString(CrossCurrent.MODERATE),
                  },
                ]
              : [
                  {
                    value: CrossCurrent.NEGLIGIBLE,
                    label: CrossCurrentToString(CrossCurrent.NEGLIGIBLE),
                  },
                  {
                    value: CrossCurrent.LOW,
                    label: CrossCurrentToString(CrossCurrent.LOW),
                  },
                  {
                    value: CrossCurrent.MODERATE,
                    label: CrossCurrentToString(CrossCurrent.MODERATE),
                  },
                  {
                    value: CrossCurrent.STRONG,
                    label: CrossCurrentToString(CrossCurrent.STRONG),
                  },
                ]
          }
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<LongitudinalCurrent>
          id="longitudinal-current"
          label={type('LongitudinalCurrentTitle')}
          value={environment.longitudinal_current}
          onChange={() => {}}
          options={[
            {
              value: LongitudinalCurrent.NEGLIGIBLE,
              label: LongitudinalCurrentToString(
                LongitudinalCurrent.NEGLIGIBLE
              ),
            },
            {
              value: LongitudinalCurrent.MODERATE,
              label: LongitudinalCurrentToString(LongitudinalCurrent.MODERATE),
            },
            {
              value: LongitudinalCurrent.STRONG,
              label: LongitudinalCurrentToString(LongitudinalCurrent.STRONG),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<WaveHeight>
          id="wave-height"
          label={type('WaveHeightTitle')}
          value={environment.wave_height}
          onChange={() => {}}
          options={[
            {
              value: WaveHeight.LOW,
              label: WaveHeightToString(WaveHeight.LOW),
            },
            {
              value: WaveHeight.MODERATE,
              label: WaveHeightToString(WaveHeight.MODERATE),
            },
            {
              value: WaveHeight.HIGH,
              label: WaveHeightToString(WaveHeight.HIGH),
            },
          ]}
        />
      </Grid>
    </Grid>
  );
}
