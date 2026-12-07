import { Trans } from 'react-i18next';

import { BoatSettingsField } from '../BoatSettings/BoatSettings.ts';
import { Change } from '../../../services/BrowserStorage/Change.ts';
import { TRANSLATION_SHORTHANDS } from '../../../i18n/TranslationShorthands.tsx';
import { useBoatManeuverabilityCoefficient } from '../../values/BoatManeuverabilityCoefficient/useBoatManeuverabilityCoefficient.ts';
import { useBoatSpeed } from '../../values/BoatSpeed/useBoatSpeed.ts';
import { useBoatTurningRadiusCoefficient } from '../../values/BoatTurningRadiusCoefficient/useBoatTurningRadiusCoefficient.ts';
import { useNumber } from '../../values/Number/useNumber.ts';

export function useBoatSettings() {
  const { GetNumberValue } = useNumber();
  const { GetBoatSpeedValue } = useBoatSpeed();
  const { GetBoatManeuverabilityCoefficientValue } =
    useBoatManeuverabilityCoefficient();
  const { GetBoatTurningRadiusCoefficientValue } =
    useBoatTurningRadiusCoefficient();

  function GetBoatSettingsLabel(columnKey: BoatSettingsField) {
    return (
      <Trans
        ns="types"
        i18nKey={`BoatSettings.${columnKey}`}
        components={TRANSLATION_SHORTHANDS}
      />
    );
  }

  function GetBoatSettingsChanges(): Change[] {
    return [
      {
        name: GetBoatSettingsLabel(BoatSettingsField.length),
        value: (s) => GetNumberValue(s.boat.length),
      },
      {
        name: GetBoatSettingsLabel(BoatSettingsField.beam),
        value: (s) => GetNumberValue(s.boat.beam),
      },
      {
        name: GetBoatSettingsLabel(BoatSettingsField.draft),
        value: (s) => GetNumberValue(s.boat.draft),
      },
      {
        name: GetBoatSettingsLabel(BoatSettingsField.speed),
        value: (s) => GetBoatSpeedValue(s.boat.speed),
      },
      {
        name: GetBoatSettingsLabel(
          BoatSettingsField.maneuverability_coefficient
        ),
        value: (s) =>
          GetBoatManeuverabilityCoefficientValue(
            s.boat.maneuverability_coefficient
          ),
      },
      {
        name: GetBoatSettingsLabel(
          BoatSettingsField.turning_radius_coefficient
        ),
        value: (s) =>
          GetBoatTurningRadiusCoefficientValue(
            s.boat.turning_radius_coefficient
          ),
      },
    ];
  }

  return { GetBoatSettingsLabel, GetBoatSettingsChanges };
}
