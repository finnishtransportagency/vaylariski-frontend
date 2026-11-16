import { Divider, Grid } from '@mui/material';

import CustomSelect from '../../../../components/CustomSelect/CustomSelect.tsx';
import CustomAutoComplete from '../../../../components/CustomAutoComplete/CustomAutoComplete.tsx';
import { DefaultShip } from '../../../../types/DefaultShip.ts';
import CustomNumber from '../../../../components/CustomNumber/CustomNumber.tsx';
import { CustomReadOnlyTextField } from '../../../../components/CustomText/CustomReadOnlyTextField.tsx';
import { useDefaultShip } from '../../../../contexts/BoatContext/BoatContext.tsx';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { CustomReadOnlyNumber } from '../../../../components/CustomNumber/CustomReadOnlyNumber.tsx';
import { Trans, useTranslation } from 'react-i18next';
import { useTypes } from '../../../../types/useTypes.tsx';
import { TRANSLATION_SHORTHANDS } from '../../../../i18n/TranslationShorthands.tsx';
import { useUserSelection } from '../../../../contexts/UserSelectionContext/UserSelectionContext.tsx';
import { BoatSpeed } from '../../../../types/BoatSpeed.ts';
import { BoatManeuverabilityCoefficient } from '../../../../types/BoatManeuverabilityCoefficient.ts';
import { BoatTurningRadiusCoefficient } from '../../../../types/BoatTurningRadiusCoefficient.ts';

export default function BoatTab() {
  const { t } = useTranslation('boatTab');
  const { boat } = useRiskSettings();
  const { defaultShips } = useDefaultShip();
  const { selectedDefaultShip: selected, selectDefaultShip } =
    useUserSelection();
  const {
    BoatManeuverabilityCoefficientToString,
    BoatTurningRadiusCoefficientToString,
    BoatSpeedToString,
    DefaultShipToString,
    type,
  } = useTypes();

  return (
    <Grid container spacing={1}>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      {defaultShips.length > 0 && (
        <Grid size={12}>
          <CustomAutoComplete<DefaultShip>
            id="boat"
            title={t('Select')}
            options={defaultShips}
            selected={selected}
            getLabel={DefaultShipToString}
            setSelected={selectDefaultShip}
          />
        </Grid>
      )}
      {selected && (
        <>
          <Grid size={12}>
            <Divider orientation="horizontal" />
          </Grid>
          <Grid size={12}>
            <CustomText
              label={t('SelectionTitle')}
              style="big"
              textAlign="center"
            />
          </Grid>
          <Grid size={3}>
            <CustomReadOnlyNumber
              id="boat-jnro"
              label={type('DefaultShip.JNRO')}
              value={selected?.JNRO}
            />
          </Grid>
          <Grid size={9}>
            <CustomReadOnlyTextField
              id="boat-route"
              label={type('DefaultShip.VAY_NIMISU')}
              value={selected?.VAY_NIMISU}
            />
          </Grid>
          <Grid size={12}>
            <CustomReadOnlyTextField
              id="boat-label"
              label={type('DefaultShip.SELITE')}
              value={selected?.SELITE}
            />
          </Grid>
          <Grid size={3}>
            <CustomReadOnlyNumber
              id="boat-size"
              label={type('DefaultShip.KOKO')}
              value={selected?.KOKO}
            />
          </Grid>
          <Grid size={3}>
            <CustomReadOnlyTextField
              id="boat-hull"
              label={type('DefaultShip.RUNKO_TKERROIN')}
              value={selected?.RUNKO_TKERROIN}
            />
          </Grid>
        </>
      )}
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText label={t('BoatTitle')} style="big" textAlign="center" />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="boat-length"
          label={type('Boat.length')}
          step={0.1}
          value={boat.length}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="boat-beam"
          label={type('Boat.beam')}
          step={0.1}
          value={boat.beam}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="boat-draft"
          label={type('Boat.draft')}
          step={0.1}
          value={boat.draft}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<BoatSpeed>
          id="boat-speed"
          label={type('Boat.speed')}
          value={boat.speed}
          onChange={() => {}}
          options={[
            {
              value: BoatSpeed.SLOW,
              label: BoatSpeedToString(BoatSpeed.SLOW),
            },
            {
              value: BoatSpeed.MODERATE,
              label: BoatSpeedToString(BoatSpeed.MODERATE),
            },
            {
              value: BoatSpeed.FAST,
              label: BoatSpeedToString(BoatSpeed.FAST),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<BoatManeuverabilityCoefficient>
          id="boat-c-maneuverability"
          label={
            <Trans
              ns="types"
              i18nKey="Boat.maneuverability_coefficient"
              components={TRANSLATION_SHORTHANDS}
            />
          }
          value={boat.maneuverability_coefficient}
          onChange={() => {}}
          options={[
            {
              value: BoatManeuverabilityCoefficient.GOOD,
              label: BoatManeuverabilityCoefficientToString(
                BoatManeuverabilityCoefficient.GOOD
              ),
            },
            {
              value: BoatManeuverabilityCoefficient.AVERAGE,
              label: BoatManeuverabilityCoefficientToString(
                BoatManeuverabilityCoefficient.AVERAGE
              ),
            },
            {
              value: BoatManeuverabilityCoefficient.WEAK,
              label: BoatManeuverabilityCoefficientToString(
                BoatManeuverabilityCoefficient.WEAK
              ),
            },
          ]}
        />
      </Grid>
      <Grid size={12}>
        <CustomSelect<BoatTurningRadiusCoefficient>
          id="boat-turning-radius"
          label={
            <Trans
              ns="types"
              i18nKey="Boat.turning_radius_coefficient"
              components={TRANSLATION_SHORTHANDS}
            />
          }
          value={boat.turning_radius_coefficient}
          onChange={() => {}}
          options={[
            {
              value: BoatTurningRadiusCoefficient.PASSENGER_SHIP,
              label: BoatTurningRadiusCoefficientToString(
                BoatTurningRadiusCoefficient.PASSENGER_SHIP
              ),
            },
            {
              value: BoatTurningRadiusCoefficient.SMALL_BULK_CARRIER,
              label: BoatTurningRadiusCoefficientToString(
                BoatTurningRadiusCoefficient.SMALL_BULK_CARRIER
              ),
            },
            {
              value: BoatTurningRadiusCoefficient.LARGE_BULK_CARRIER,
              label: BoatTurningRadiusCoefficientToString(
                BoatTurningRadiusCoefficient.LARGE_BULK_CARRIER
              ),
            },
            {
              value: BoatTurningRadiusCoefficient.POST_PANAMAX,
              label: BoatTurningRadiusCoefficientToString(
                BoatTurningRadiusCoefficient.POST_PANAMAX
              ),
            },
          ]}
        />
      </Grid>
    </Grid>
  );
}
