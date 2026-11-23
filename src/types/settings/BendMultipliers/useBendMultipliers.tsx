import { ReactElement } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { BendMultipliers, BendMultipliersField } from './BendMultipliers.ts';
import { Change } from '../../../services/BrowserStorage/Change.ts';
import { RiskSettings } from '../RiskSettings/RiskSettings.ts';
import { useNumber } from '../../values/Number/useNumber.ts';

export function useBendMultipliers() {
  const { t } = useTranslation('types');
  const { GetNumberValue } = useNumber();

  function GetBendMultipliersLabel(columnKey: BendMultipliersField) {
    return <Trans ns="types" i18nKey={`BendMultipliers.${columnKey}`} />;
  }

  function GetBendMultipliersValue(
    columnKey: BendMultipliersField,
    row: BendMultipliers
  ): string {
    return GetNumberValue(row[columnKey]);
  }

  function GetBendMultipliersChanges(
    GetName: (suffix: string) => ReactElement,
    GetValue: (risk: RiskSettings) => BendMultipliers
  ): Change[] {
    return [
      {
        name: GetName(t('BendMultipliers.1')),
        value: (s) => GetNumberValue(GetValue(s)[BendMultipliersField.item1]),
      },
      {
        name: GetName(t('BendMultipliers.2')),
        value: (s) => GetNumberValue(GetValue(s)[BendMultipliersField.item2]),
      },
      {
        name: GetName(t('BendMultipliers.3')),
        value: (s) => GetNumberValue(GetValue(s)[BendMultipliersField.item3]),
      },
      {
        name: GetName(t('BendMultipliers.4')),
        value: (s) => GetNumberValue(GetValue(s)[BendMultipliersField.item4]),
      },
      {
        name: GetName(t('BendMultipliers.5')),
        value: (s) => GetNumberValue(GetValue(s)[BendMultipliersField.item5]),
      },
    ];
  }

  return {
    GetBendMultipliersLabel,
    GetBendMultipliersValue,
    GetBendMultipliersChanges,
  };
}
