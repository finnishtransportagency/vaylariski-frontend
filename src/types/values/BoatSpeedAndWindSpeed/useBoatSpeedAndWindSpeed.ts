import { useTranslation } from 'react-i18next';
import { BoatSpeed } from '../BoatSpeed/BoatSpeed.ts';
import { WindSpeed } from '../WindSpeed/WindSpeed.ts';

export function useBoatSpeedAndWindSpeed() {
  const { t } = useTranslation('values');

  function GetBoatSpeedAndWindSpeedLabel(
    boatSpeed: BoatSpeed,
    windSpeed: WindSpeed
  ): string {
    return t(`BoatSpeedAndWindSpeed.${boatSpeed}.${windSpeed}`);
  }

  return { GetBoatSpeedAndWindSpeedLabel };
}
