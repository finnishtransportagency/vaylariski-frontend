import { useTranslation } from 'react-i18next';
import { CrossCurrent } from './CrossCurrent.ts';

export function useCrossCurrent() {
  const { t } = useTranslation('values');

  function GetCrossCurrentValue(columnKey: CrossCurrent): string {
    return t(`CrossCurrent.${columnKey}`);
  }

  return { GetCrossCurrentValue };
}
