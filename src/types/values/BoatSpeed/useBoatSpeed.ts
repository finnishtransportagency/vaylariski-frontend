import { useTranslation } from 'react-i18next';
import { BoatSpeed } from './BoatSpeed.ts';

export function useBoatSpeed() {
  const { t } = useTranslation('values');

  function GetBoatSpeedValue(columnKey: BoatSpeed): string {
    return t(`BoatSpeed.${columnKey}`);
  }

  return { GetBoatSpeedValue };
}
