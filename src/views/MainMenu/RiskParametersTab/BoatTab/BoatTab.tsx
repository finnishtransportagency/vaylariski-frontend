import { Divider, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

import CustomAutoComplete from '../../../../components/CustomAutoComplete/CustomAutoComplete.tsx';
import CustomNumber from '../../../../components/CustomNumber/CustomNumber.tsx';
import CustomSelect from '../../../../components/CustomSelect/CustomSelect.tsx';
import { BoatManeuverabilityCoefficient } from '../../../../types/values/BoatManeuverabilityCoefficient/BoatManeuverabilityCoefficient.ts';
import {
  BoatOption,
  BoatOptionField,
} from '../../../../types/results/BoatOption/BoatOption.ts';
import { BoatSettingsField } from '../../../../types/settings/BoatSettings/BoatSettings.ts';
import { BoatSpeed } from '../../../../types/values/BoatSpeed/BoatSpeed.ts';
import { BoatTurningRadiusCoefficient } from '../../../../types/values/BoatTurningRadiusCoefficient/BoatTurningRadiusCoefficient.ts';
import { CustomReadOnlyTextField } from '../../../../components/CustomText/CustomReadOnlyTextField.tsx';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { useBoatManeuverabilityCoefficient } from '../../../../types/values/BoatManeuverabilityCoefficient/useBoatManeuverabilityCoefficient.ts';
import { useBoatOption } from '../../../../types/results/BoatOption/useBoatOption.tsx';
import { useBoatSettings } from '../../../../types/settings/BoatSettings/useBoatSettings.tsx';
import { useBoatSpeed } from '../../../../types/values/BoatSpeed/useBoatSpeed.ts';
import { useBoatTurningRadiusCoefficient } from '../../../../types/values/BoatTurningRadiusCoefficient/useBoatTurningRadiusCoefficient.ts';
import { useDefaultShip } from '../../../../contexts/BoatContext/BoatContext.tsx';
import { useOptional } from '../../../../types/values/Optional/useOptional.ts';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { useUserSelection } from '../../../../contexts/UserSelectionContext/UserSelectionContext.tsx';

export default function BoatTab() {
  const { t } = useTranslation('boatTab');
  const { boat, setBoatSettings } = useRiskSettings();
  const { defaultShips } = useDefaultShip();
  const { selectedDefaultShip: selected, selectDefaultShip } =
    useUserSelection();
  const { GetBoatOptionNameString, GetBoatOptionValue, GetBoatOptionLabel } =
    useBoatOption();
  const { GetBoatSettingsLabel } = useBoatSettings();
  const { GetOptionalValue } = useOptional();
  const { GetBoatSpeedValue } = useBoatSpeed();
  const { GetBoatManeuverabilityCoefficientValue } =
    useBoatManeuverabilityCoefficient();
  const { GetBoatTurningRadiusCoefficientValue } =
    useBoatTurningRadiusCoefficient();

  return (
    <Grid container spacing={'0.5rem'}>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      {defaultShips.length > 0 && (
        <Grid size={12}>
          <CustomAutoComplete<BoatOption>
            id="boat"
            title={t('Select')}
            options={defaultShips}
            selected={selected}
            getLabel={(val) => GetOptionalValue(GetBoatOptionNameString, val)}
            getValue={(val) => GetOptionalValue(GetBoatOptionNameString, val)}
            setSelected={(defaultShip) => {
              selectDefaultShip(defaultShip);
              if (!!defaultShip) {
                setBoatSettings({
                  ...boat,
                  length: defaultShip[BoatOptionField.PITUUS],
                  beam: defaultShip[BoatOptionField.LEVEYS],
                  draft: defaultShip[BoatOptionField.SYVAYS],
                });
              }
            }}
          />
        </Grid>
      )}
      {selected && (
        <>
          <Grid size={12}>
            <Divider orientation="horizontal" />
          </Grid>
          <Grid size={12}>
            <CustomText style="big" textAlign="center">
              {t('SelectionTitle')}
            </CustomText>
          </Grid>
          <Grid size={3}>
            <CustomReadOnlyTextField
              id="boat-jnro"
              label={GetBoatOptionLabel(BoatOptionField.JNRO)}
              value={GetBoatOptionValue(BoatOptionField.JNRO, selected)}
            />
          </Grid>
          <Grid size={9}>
            <CustomReadOnlyTextField
              id="boat-route"
              label={GetBoatOptionLabel(BoatOptionField.VAY_NIMISU)}
              value={GetBoatOptionValue(BoatOptionField.VAY_NIMISU, selected)}
            />
          </Grid>
          <Grid size={12}>
            <CustomReadOnlyTextField
              id="boat-label"
              label={GetBoatOptionLabel(BoatOptionField.SELITE)}
              value={GetBoatOptionValue(BoatOptionField.SELITE, selected)}
            />
          </Grid>
          <Grid size={3}>
            <CustomReadOnlyTextField
              id="boat-size"
              label={GetBoatOptionLabel(BoatOptionField.KOKO)}
              value={GetBoatOptionValue(BoatOptionField.KOKO, selected)}
            />
          </Grid>
          <Grid size={3}>
            <CustomReadOnlyTextField
              id="boat-hull"
              label={GetBoatOptionLabel(BoatOptionField.RUNKO_TKERROIN)}
              value={GetBoatOptionValue(
                BoatOptionField.RUNKO_TKERROIN,
                selected
              )}
            />
          </Grid>
        </>
      )}
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText style="big" textAlign="center">
          {t('BoatTitle')}
        </CustomText>
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="boat-length"
          label={GetBoatSettingsLabel(BoatSettingsField.length)}
          step={0.1}
          minValue={0.1}
          maxValue={10000}
          setValue={(length) =>
            typeof length !== 'undefined' &&
            setBoatSettings({
              ...boat,
              length,
            })
          }
          value={boat.length}
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="boat-beam"
          label={GetBoatSettingsLabel(BoatSettingsField.beam)}
          step={0.1}
          minValue={0.1}
          maxValue={2000}
          value={boat.beam}
          setValue={(beam) =>
            typeof beam !== 'undefined' &&
            setBoatSettings({
              ...boat,
              beam,
            })
          }
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="boat-draft"
          label={GetBoatSettingsLabel(BoatSettingsField.draft)}
          step={0.1}
          minValue={0.1}
          maxValue={500}
          value={boat.draft}
          setValue={(draft) =>
            typeof draft !== 'undefined' &&
            setBoatSettings({
              ...boat,
              draft,
            })
          }
          textAlign="center"
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<BoatSpeed>
          id="boat-speed"
          label={GetBoatSettingsLabel(BoatSettingsField.speed)}
          value={boat.speed}
          onChange={(speed) => !!speed && setBoatSettings({ ...boat, speed })}
          options={[
            {
              value: BoatSpeed.SLOW,
              label: GetBoatSpeedValue(BoatSpeed.SLOW),
            },
            {
              value: BoatSpeed.MODERATE,
              label: GetBoatSpeedValue(BoatSpeed.MODERATE),
            },
            {
              value: BoatSpeed.FAST,
              label: GetBoatSpeedValue(BoatSpeed.FAST),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<BoatManeuverabilityCoefficient>
          id="boat-c-maneuverability"
          label={GetBoatSettingsLabel(
            BoatSettingsField.maneuverability_coefficient
          )}
          value={boat.maneuverability_coefficient}
          onChange={(maneuverability_coefficient) =>
            !!maneuverability_coefficient &&
            setBoatSettings({
              ...boat,
              maneuverability_coefficient,
            })
          }
          options={[
            {
              value: BoatManeuverabilityCoefficient.GOOD,
              label: GetBoatManeuverabilityCoefficientValue(
                BoatManeuverabilityCoefficient.GOOD
              ),
            },
            {
              value: BoatManeuverabilityCoefficient.AVERAGE,
              label: GetBoatManeuverabilityCoefficientValue(
                BoatManeuverabilityCoefficient.AVERAGE
              ),
            },
            {
              value: BoatManeuverabilityCoefficient.WEAK,
              label: GetBoatManeuverabilityCoefficientValue(
                BoatManeuverabilityCoefficient.WEAK
              ),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<BoatTurningRadiusCoefficient>
          id="boat-turning-radius"
          label={GetBoatSettingsLabel(
            BoatSettingsField.turning_radius_coefficient
          )}
          value={boat.turning_radius_coefficient}
          onChange={(turning_radius_coefficient) => {
            !!turning_radius_coefficient &&
              setBoatSettings({ ...boat, turning_radius_coefficient });
          }}
          options={[
            {
              value: BoatTurningRadiusCoefficient.PASSENGER_SHIP,
              label: GetBoatTurningRadiusCoefficientValue(
                BoatTurningRadiusCoefficient.PASSENGER_SHIP
              ),
            },
            {
              value: BoatTurningRadiusCoefficient.SMALL_BULK_CARRIER,
              label: GetBoatTurningRadiusCoefficientValue(
                BoatTurningRadiusCoefficient.SMALL_BULK_CARRIER
              ),
            },
            {
              value: BoatTurningRadiusCoefficient.LARGE_BULK_CARRIER,
              label: GetBoatTurningRadiusCoefficientValue(
                BoatTurningRadiusCoefficient.LARGE_BULK_CARRIER
              ),
            },
            {
              value: BoatTurningRadiusCoefficient.POST_PANAMAX,
              label: GetBoatTurningRadiusCoefficientValue(
                BoatTurningRadiusCoefficient.POST_PANAMAX
              ),
            },
          ]}
        />
      </Grid>
    </Grid>
  );
}
