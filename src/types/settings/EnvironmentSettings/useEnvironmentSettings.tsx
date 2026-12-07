import { Trans } from 'react-i18next';

import { Change } from '../../../services/BrowserStorage/Change.ts';
import { EnvironmentSettingsField } from './EnvironmentSettings.ts';
import { useCrossCurrent } from '../../values/CrossCurrent/useCrossCurrent.ts';
import { useLongitudinalCurrent } from '../../values/LongitudinalCurrent/useLongitudinalCurrent.ts';
import { useWaveHeight } from '../../values/WaveHeight/useWaveHeight.ts';
import { useWindSpeed } from '../../values/WindSpeed/useWindSpeed.ts';

export function useEnvironmentSettings() {
  const { GetWindSpeedValue } = useWindSpeed();
  const { GetCrossCurrentValue } = useCrossCurrent();
  const { GetLongitudinalCurrentValue } = useLongitudinalCurrent();
  const { GetWaveHeightValue } = useWaveHeight();

  function GetEnvironmentSettingsLabel(columnKey: EnvironmentSettingsField) {
    return <Trans ns="types" i18nKey={`EnvironmentSettings.${columnKey}`} />;
  }

  function GetEnvironmentSettingsChanges(): Change[] {
    return [
      {
        name: GetEnvironmentSettingsLabel(EnvironmentSettingsField.wind_speed),
        value: (s) => GetWindSpeedValue(s.environment.wind_speed),
      },
      {
        name: GetEnvironmentSettingsLabel(
          EnvironmentSettingsField.cross_current
        ),
        value: (s) => GetCrossCurrentValue(s.environment.cross_current),
      },
      {
        name: GetEnvironmentSettingsLabel(
          EnvironmentSettingsField.longitudinal_current
        ),
        value: (s) =>
          GetLongitudinalCurrentValue(s.environment.longitudinal_current),
      },
      {
        name: GetEnvironmentSettingsLabel(EnvironmentSettingsField.wave_height),
        value: (s) => GetWaveHeightValue(s.environment.wave_height),
      },
    ];
  }

  return { GetEnvironmentSettingsLabel, GetEnvironmentSettingsChanges };
}
