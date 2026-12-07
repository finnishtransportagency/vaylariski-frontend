import { useTranslation } from 'react-i18next';
import { BoatTurningRadiusCoefficient } from './BoatTurningRadiusCoefficient.ts';

export function useBoatTurningRadiusCoefficient() {
  const { t } = useTranslation('values');

  function GetBoatTurningRadiusCoefficientValue(
    columnKey: BoatTurningRadiusCoefficient
  ): string {
    return t(`BoatTurningRadiusCoefficient.${columnKey}`);
  }

  return { GetBoatTurningRadiusCoefficientValue };
}
