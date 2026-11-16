import { Divider, Grid } from '@mui/material';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { CustomRangeMultiplier } from '../../../../components/CustomRangeMultiplier/CustomRangeMultiplier.tsx';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { CustomRangeSelect } from '../../../../components/CustomRangeSelect/CustomRangeSelect.tsx';
import { CustomTooltip } from '../../../../components/CustomTooltip/CustomTooltip.tsx';
import { ReactNode } from 'react';
import { Trans } from 'react-i18next';
import { TRANSLATION_SHORTHANDS } from '../../../../i18n/TranslationShorthands.tsx';

export default function BendTab() {
  const { boat, bend } = useRiskSettings();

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
        <CustomRangeSelect
          unit={BSIUnit}
          value={bend.bend_radius[1]}
          upperLimit={bend.bend_radius_limits[1]}
        />
      </Grid>
      <Grid size={12}>
        <CustomRangeSelect
          unit={BSIUnit}
          lowerLimit={bend.bend_radius_limits[1]}
          value={bend.bend_radius[2]}
          upperLimit={bend.bend_radius_limits[2]}
        />
      </Grid>
      <Grid size={12}>
        <CustomRangeSelect
          unit={BSIUnit}
          lowerLimit={bend.bend_radius_limits[2]}
          value={bend.bend_radius[3]}
          upperLimit={bend.bend_radius_limits[3]}
        />
      </Grid>
      <Grid size={12}>
        <CustomRangeSelect
          unit={BSIUnit}
          lowerLimit={bend.bend_radius_limits[3]}
          value={bend.bend_radius[4]}
          upperLimit={bend.bend_radius_limits[4]}
        />
      </Grid>
      <Grid size={12}>
        <CustomRangeSelect
          unit={BSIUnit}
          lowerLimit={bend.bend_radius_limits[4]}
          value={bend.bend_radius[5]}
        />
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
        <CustomRangeSelect
          unit={angle}
          value={bend.bend_angle[1]}
          upperLimit={bend.bend_angle_limits[1]}
        />
      </Grid>
      <Grid size={12}>
        <CustomRangeSelect
          unit={angle}
          lowerLimit={bend.bend_angle_limits[1]}
          value={bend.bend_angle[2]}
          upperLimit={bend.bend_angle_limits[2]}
        />
      </Grid>
      <Grid size={12}>
        <CustomRangeSelect
          unit={angle}
          lowerLimit={bend.bend_angle_limits[2]}
          value={bend.bend_angle[3]}
          upperLimit={bend.bend_angle_limits[3]}
        />
      </Grid>
      <Grid size={12}>
        <CustomRangeSelect
          unit={angle}
          lowerLimit={bend.bend_angle_limits[3]}
          value={bend.bend_angle[4]}
          upperLimit={bend.bend_angle_limits[4]}
        />
      </Grid>
      <Grid size={12}>
        <CustomRangeSelect
          unit={angle}
          lowerLimit={bend.bend_angle_limits[4]}
          value={bend.bend_angle[5]}
        />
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
        <CustomRangeMultiplier id="multipliers-sbend-1" value={bend.S_bend[1]}>
          <Trans
            ns="bendTab"
            i18nKey="SBendLengthAtLeast"
            values={{ length: 6 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier id="multipliers-sbend-2" value={bend.S_bend[2]}>
          <Trans
            ns="bendTab"
            i18nKey="SBendLengthBelow"
            values={{ length: 6 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier id="multipliers-sbend-3" value={bend.S_bend[3]}>
          <Trans
            ns="bendTab"
            i18nKey="SBendLengthBelow"
            values={{ length: 5 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier id="multipliers-sbend-4" value={bend.S_bend[4]}>
          <Trans
            ns="bendTab"
            i18nKey="SBendLengthBelow"
            values={{ length: 4 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier id="multipliers-sbend-5" value={bend.S_bend[5]}>
          <Trans
            ns="bendTab"
            i18nKey="SBendLengthBelow"
            values={{ length: 3 * boat.length }}
          />
        </CustomRangeMultiplier>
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
        <CustomRangeMultiplier id="multipliers-ubend-1" value={bend.U_bend[1]}>
          <Trans
            ns="bendTab"
            i18nKey="UBendLengthAtLeast"
            values={{ length: 5 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier id="multipliers-ubend-2" value={bend.U_bend[2]}>
          <Trans
            ns="bendTab"
            i18nKey="UBendLengthBelow"
            values={{ length: 5 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier id="multipliers-ubend-3" value={bend.U_bend[3]}>
          <Trans
            ns="bendTab"
            i18nKey="UBendLengthBelow"
            values={{ length: 4 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier id="multipliers-ubend-4" value={bend.U_bend[4]}>
          <Trans
            ns="bendTab"
            i18nKey="UBendLengthBelow"
            values={{ length: 3 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier id="multipliers-ubend-5" value={bend.U_bend[5]}>
          <Trans
            ns="bendTab"
            i18nKey="UBendLengthBelow"
            values={{ length: 2 * boat.length }}
          />
        </CustomRangeMultiplier>
      </Grid>
    </Grid>
  );
}
