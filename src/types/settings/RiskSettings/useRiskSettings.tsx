import { Trans } from 'react-i18next';

import { Change } from '../../../services/BrowserStorage/Change.ts';
import { RiskSettingsField } from './RiskSettings.ts';
import { useBendSettings } from '../BendSettings/useBendSettings.tsx';
import { useBoatSettings } from '../BoatSettings/useBoatSettings.tsx';
import { useBoolean } from '../../values/Boolean/useBoolean.ts';
import { useCalculationInterval } from '../../values/CalculationInterval/useCalculationInterval.ts';
import { useChannelSettings } from '../ChannelSettings/useChannelSettings.tsx';
import { useEnvironmentSettings } from '../EnvironmentSettings/useEnvironmentSettings.tsx';
import { useMultiplierSettings } from '../MultiplierSettings/useMultiplierSettings.tsx';

export function useRiskSettings() {
  const { GetBooleanValue } = useBoolean();
  const { GetCalculationIntervalValue } = useCalculationInterval();
  const { GetBoatSettingsChanges } = useBoatSettings();
  const { GetChannelSettingsChanges } = useChannelSettings();
  const { GetEnvironmentSettingsChanges } = useEnvironmentSettings();
  const { GetMultiplierSettingsChanges } = useMultiplierSettings();
  const { GetBendSettingsChanges } = useBendSettings();

  function GetRiskSettingsLabel(columnKey: RiskSettingsField) {
    return <Trans ns="types" i18nKey={`RiskSettings.${columnKey}`} />;
  }

  function GetRiskSettingsChanges(): Change[] {
    return [
      {
        name: GetRiskSettingsLabel(RiskSettingsField.useChannelMinimumWidth),
        value: (s) => GetBooleanValue(s.useChannelMinimumWidth),
      },
      {
        name: GetRiskSettingsLabel(RiskSettingsField.calculationInterval),
        value: (s) => GetCalculationIntervalValue(s.calculationInterval),
      },
      ...GetBoatSettingsChanges(),
      ...GetChannelSettingsChanges(),
      ...GetEnvironmentSettingsChanges(),
      ...GetMultiplierSettingsChanges(),
      ...GetBendSettingsChanges(),
    ];
  }

  return { GetRiskSettingsLabel, GetRiskSettingsChanges };
}
