import { ReactElement } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { BendLimits, BendLimitsField } from './BendLimits.ts';
import { Change } from '../../../services/BrowserStorage/Change.ts';
import { RiskSettings } from '../RiskSettings/RiskSettings.ts';
import { useNumber } from '../../values/Number/useNumber.ts';

export function useBendLimits() {
  const { t } = useTranslation('types');
  const { GetNumberValue } = useNumber();

  function GetBendLimitsLabel(columnKey: BendLimitsField) {
    return <Trans ns="types" i18nKey={`BendLimits.${columnKey}`} />;
  }

  function GetBendLimitsValue(
    columnKey: BendLimitsField,
    row: BendLimits
  ): string {
    return GetNumberValue(row[columnKey]);
  }

  function GetBendLimitsChanges(
    GetName: (suffix: string) => ReactElement,
    GetValue: (risk: RiskSettings) => BendLimits
  ): Change[] {
    return [
      {
        name: GetName(t('BendLimits.1')),
        value: (s) => GetNumberValue(GetValue(s)[BendLimitsField.item1]),
      },
      {
        name: GetName(t('BendLimits.2')),
        value: (s) => GetNumberValue(GetValue(s)[BendLimitsField.item2]),
      },
      {
        name: GetName(t('BendLimits.3')),
        value: (s) => GetNumberValue(GetValue(s)[BendLimitsField.item3]),
      },
      {
        name: GetName(t('BendLimits.4')),
        value: (s) => GetNumberValue(GetValue(s)[BendLimitsField.item4]),
      },
    ];
  }

  return { GetBendLimitsLabel, GetBendLimitsValue, GetBendLimitsChanges };
}
