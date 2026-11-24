import { Divider, Grid } from '@mui/material';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { CustomMultiplier } from '../../../../components/CustomMultiplier/CustomMultiplier.tsx';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { CustomRange } from '../../../../components/CustomRange/CustomRange.tsx';
import { CustomTooltip } from '../../../../components/CustomTooltip/CustomTooltip.tsx';
import { ReactNode } from 'react';
import { Trans } from 'react-i18next';
import { TRANSLATION_SHORTHANDS } from '../../../../i18n/TranslationShorthands.tsx';
import { BendSettingsField } from '../../../../types/settings/BendSettings/BendSettings.ts';
import { BendMultipliersField } from '../../../../types/settings/BendMultipliers/BendMultipliers.ts';
import { BendLimitsField } from '../../../../types/settings/BendLimits/BendLimits.ts';

export default function BendTab() {
  const { boat, bend, setBendSettings } = useRiskSettings();

  // TODO: The input should be R_b limits directly, not some indirect BMI
  const boatLength = boat.length;
  const boatTurningRadiusCoefficient = boat.turning_radius_coefficient;
  const boatTurningRadius = boatLength * boatTurningRadiusCoefficient;
  const BSIUnit: ReactNode = (
    <>
      {TRANSLATION_SHORTHANDS.Rb} / {boatTurningRadius} m
    </>
  );
  const angle: ReactNode = TRANSLATION_SHORTHANDS.angle;
  const components = { ...TRANSLATION_SHORTHANDS, BSIUnit: BSIUnit };
  const step = 0.01;

  function setBendMultiplier(
    setting:
      | BendSettingsField.bend_radius
      | BendSettingsField.bend_angle
      | BendSettingsField.S_bend
      | BendSettingsField.U_bend,
    field: BendMultipliersField,
    value: number
  ) {
    setBendSettings({
      ...bend,
      [setting]: {
        ...bend[setting],
        [field]: value,
      },
    });
  }

  function setBendLimit(
    setting:
      | BendSettingsField.bend_radius_limits
      | BendSettingsField.bend_angle_limits,
    field: BendLimitsField,
    value: number
  ) {
    setBendSettings({
      ...bend,
      [setting]: {
        ...bend[setting],
        [field]: value,
      },
    });
  }

  return (
    <Grid container size={12}>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={10}>
        <CustomText
          label={
            <Trans ns="bendTab" i18nKey="PFBend" components={components} />
          }
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={2}>
        <CustomTooltip>
          <Trans ns="bendTab" i18nKey="PFBendTooltip" components={components} />
        </CustomTooltip>
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={10}>
        <CustomText
          label={
            <Trans ns="bendTab" i18nKey="PFBend1" components={components} />
          }
          style="medium"
          textAlign="center"
        />
      </Grid>
      <Grid size={2}>
        <CustomTooltip>
          <Trans ns="bendTab" i18nKey="PFBend1Tooltip" components={components}>
            {{ boat }}
          </Trans>
        </CustomTooltip>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_radius[1]"
          value={bend.bend_radius[1]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_radius,
              BendMultipliersField.item1,
              val
            )
          }
        >
          <CustomRange
            id="bend_radius_limits[1]"
            unit={BSIUnit}
            comparison="below"
            minLimit={step}
            limit={bend.bend_radius_limits[1]}
            maxLimit={bend.bend_radius_limits[2] - step}
            setLimit={(lim) =>
              setBendLimit(
                BendSettingsField.bend_radius_limits,
                BendLimitsField.item1,
                lim
              )
            }
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_radius[2]"
          value={bend.bend_radius[2]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_radius,
              BendMultipliersField.item2,
              val
            )
          }
        >
          <CustomRange
            id="bend_radius_limits[2]"
            comparison="below"
            unit={BSIUnit}
            minLimit={bend.bend_radius_limits[1] + step}
            limit={bend.bend_radius_limits[2]}
            maxLimit={bend.bend_radius_limits[3] - step}
            setLimit={(lim) =>
              setBendLimit(
                BendSettingsField.bend_radius_limits,
                BendLimitsField.item2,
                lim
              )
            }
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_radius[3]"
          value={bend.bend_radius[3]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_radius,
              BendMultipliersField.item3,
              val
            )
          }
        >
          <CustomRange
            id="bend_radius_limits[3]"
            comparison="below"
            unit={BSIUnit}
            minLimit={bend.bend_radius_limits[2] + step}
            limit={bend.bend_radius_limits[3]}
            maxLimit={bend.bend_radius_limits[4] - step}
            setLimit={(lim) =>
              setBendLimit(
                BendSettingsField.bend_radius_limits,
                BendLimitsField.item3,
                lim
              )
            }
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_radius[4]"
          value={bend.bend_radius[4]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_radius,
              BendMultipliersField.item4,
              val
            )
          }
        >
          <CustomRange
            id="bend_radius_limits[4]"
            comparison="below"
            unit={BSIUnit}
            minLimit={bend.bend_radius_limits[3] + step}
            limit={bend.bend_radius_limits[4]}
            setLimit={(lim) =>
              setBendLimit(
                BendSettingsField.bend_radius_limits,
                BendLimitsField.item4,
                lim
              )
            }
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_radius[5]"
          value={bend.bend_radius[5]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_radius,
              BendMultipliersField.item5,
              val
            )
          }
        >
          <CustomRange
            id="bend_radius_limits[4]_readonly"
            comparison="at_least"
            unit={BSIUnit}
            limit={bend.bend_radius_limits[4]}
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={10}>
        <CustomText
          label={
            <Trans ns="bendTab" i18nKey="PFBend2" components={components} />
          }
          style="medium"
          textAlign="center"
        />
      </Grid>
      <Grid size={2}>
        <CustomTooltip>
          <Trans
            ns="bendTab"
            i18nKey="PFBend2Tooltip"
            components={components}
          />
        </CustomTooltip>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_angle[1]"
          value={bend.bend_angle[1]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_angle,
              BendMultipliersField.item1,
              val
            )
          }
        >
          <CustomRange
            id="bend_angle_limits[1]"
            comparison="below"
            unit={angle}
            minLimit={step}
            limit={bend.bend_angle_limits[1]}
            maxLimit={bend.bend_angle_limits[2] - step}
            setLimit={(lim) =>
              setBendLimit(
                BendSettingsField.bend_angle_limits,
                BendLimitsField.item1,
                lim
              )
            }
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_angle[2]"
          value={bend.bend_angle[2]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_angle,
              BendMultipliersField.item2,
              val
            )
          }
        >
          <CustomRange
            id="bend_angle_limits[2]"
            comparison="below"
            unit={angle}
            minLimit={bend.bend_angle_limits[1] + step}
            limit={bend.bend_angle_limits[2]}
            maxLimit={bend.bend_angle_limits[3] - step}
            setLimit={(lim) =>
              setBendLimit(
                BendSettingsField.bend_angle_limits,
                BendLimitsField.item2,
                lim
              )
            }
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_angle[3]"
          value={bend.bend_angle[3]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_angle,
              BendMultipliersField.item3,
              val
            )
          }
        >
          <CustomRange
            id="bend_angle_limits[3]"
            comparison="below"
            unit={angle}
            minLimit={bend.bend_angle_limits[2] + step}
            limit={bend.bend_angle_limits[3]}
            maxLimit={bend.bend_angle_limits[4] - step}
            setLimit={(lim) =>
              setBendLimit(
                BendSettingsField.bend_angle_limits,
                BendLimitsField.item3,
                lim
              )
            }
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_angle[4]"
          value={bend.bend_angle[4]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_angle,
              BendMultipliersField.item4,
              val
            )
          }
        >
          <CustomRange
            id="bend_angle_limits[4]"
            comparison="below"
            unit={angle}
            minLimit={bend.bend_angle_limits[3] + step}
            limit={bend.bend_angle_limits[4]}
            setLimit={(lim) =>
              setBendLimit(
                BendSettingsField.bend_angle_limits,
                BendLimitsField.item4,
                lim
              )
            }
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="bend_angle[5]"
          value={bend.bend_angle[5]}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.bend_angle,
              BendMultipliersField.item5,
              val
            )
          }
        >
          <CustomRange
            id="bend_angle_limits[4]_readonly"
            comparison="at_least"
            unit={angle}
            limit={bend.bend_angle_limits[4]}
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={10}>
        <CustomText
          label={<Trans ns="bendTab" i18nKey="SBend" />}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={2}>
        <CustomTooltip>
          <Trans ns="bendTab" i18nKey="SBendTooltip">
            {{ boat }}
          </Trans>
        </CustomTooltip>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-sbend-1"
          value={bend.S_bend[1]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.S_bend,
              BendMultipliersField.item1,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="SBendLengthAtLeast"
                values={{ length: 6 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-sbend-2"
          value={bend.S_bend[2]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.S_bend,
              BendMultipliersField.item2,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="SBendLengthBelow"
                values={{ length: 6 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-sbend-3"
          value={bend.S_bend[3]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.S_bend,
              BendMultipliersField.item3,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="SBendLengthBelow"
                values={{ length: 5 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-sbend-4"
          value={bend.S_bend[4]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.S_bend,
              BendMultipliersField.item4,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="SBendLengthBelow"
                values={{ length: 4 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-sbend-5"
          value={bend.S_bend[5]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.S_bend,
              BendMultipliersField.item5,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="SBendLengthBelow"
                values={{ length: 3 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={10}>
        <CustomText
          label={<Trans ns="bendTab" i18nKey="UBend" />}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={2}>
        <CustomTooltip>
          <Trans ns="bendTab" i18nKey="UBendTooltip">
            {{ boat }}
          </Trans>
        </CustomTooltip>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-ubend-1"
          value={bend.U_bend[1]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.U_bend,
              BendMultipliersField.item1,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="UBendLengthAtLeast"
                values={{ length: 5 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-ubend-2"
          value={bend.U_bend[2]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.U_bend,
              BendMultipliersField.item2,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="UBendLengthBelow"
                values={{ length: 5 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-ubend-3"
          value={bend.U_bend[3]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.U_bend,
              BendMultipliersField.item3,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="UBendLengthBelow"
                values={{ length: 4 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-ubend-4"
          value={bend.U_bend[4]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.U_bend,
              BendMultipliersField.item4,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="UBendLengthBelow"
                values={{ length: 3 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id="multipliers-ubend-5"
          value={bend.U_bend[5]}
          setValue={(val) =>
            setBendMultiplier(
              BendSettingsField.U_bend,
              BendMultipliersField.item5,
              val
            )
          }
        >
          <CustomText
            label={
              <Trans
                ns="bendTab"
                i18nKey="UBendLengthBelow"
                values={{ length: 2 * boat.length }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
    </Grid>
  );
}
