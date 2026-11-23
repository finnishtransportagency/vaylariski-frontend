import { useTranslation } from 'react-i18next';
import { CalculationInterval } from './CalculationInterval.ts';

export function useCalculationInterval() {
  const { t } = useTranslation('values');

  function GetCalculationIntervalValue(columnKey: CalculationInterval): string {
    return t('CalculationInterval', { interval: columnKey });
  }

  return { GetCalculationIntervalValue };
}
