import { useTranslation } from 'react-i18next';
import { WindSpeed } from './WindSpeed.ts';

export function useWindSpeed() {
  const { t } = useTranslation('values');

  function GetWindSpeedValue(columnKey: WindSpeed): string {
    return t(`WindSpeed.${columnKey}`);
  }

  return { GetWindSpeedValue };
}
