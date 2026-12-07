import { useTranslation } from 'react-i18next';
import { BoatManeuverabilityCoefficient } from './BoatManeuverabilityCoefficient.ts';

export function useBoatManeuverabilityCoefficient() {
  const { t } = useTranslation('values');

  function GetBoatManeuverabilityCoefficientValue(
    columnKey: BoatManeuverabilityCoefficient
  ): string {
    return t(`BoatManeuverabilityCoefficient.${columnKey}`);
  }

  return { GetBoatManeuverabilityCoefficientValue };
}
