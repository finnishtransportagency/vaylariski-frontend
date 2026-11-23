import { useTranslation } from 'react-i18next';
import { LongitudinalCurrent } from './LongitudinalCurrent.ts';

export function useLongitudinalCurrent() {
  const { t } = useTranslation('values');

  function GetLongitudinalCurrentValue(columnKey: LongitudinalCurrent): string {
    return t(`LongitudinalCurrent.${columnKey}`);
  }

  return { GetLongitudinalCurrentValue };
}
