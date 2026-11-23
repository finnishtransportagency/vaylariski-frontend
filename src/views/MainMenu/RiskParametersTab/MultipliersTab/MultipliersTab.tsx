import { Divider } from '@mui/material';
import { Grid } from '@mui/material';
import { Trans, useTranslation } from 'react-i18next';

import CustomNumber from '../../../../components/CustomNumber/CustomNumber.tsx';
import { ChannelType } from '../../../../types/values/ChannelType/ChannelType.ts';
import { CustomRangeMultiplier } from '../../../../components/CustomRangeMultiplier/CustomRangeMultiplier.tsx';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { CustomTooltip } from '../../../../components/CustomTooltip/CustomTooltip.tsx';
import { MultiplierSettingField } from '../../../../types/settings/MultiplierSettings/MultiplierSettings.ts';
import { WeightFactorsField } from '../../../../types/settings/WeightFactors/WeightFactors.ts';
import { useBoatSpeedAndChannelEdge } from '../../../../types/values/BoatSpeedAndChannelEdge/useBoatSpeedAndChannelEdge.ts';
import { useBoatSpeedAndWindSpeed } from '../../../../types/values/BoatSpeedAndWindSpeed/useBoatSpeedAndWindSpeed.ts';
import { useMultiplierSettings } from '../../../../types/settings/MultiplierSettings/useMultiplierSettings.tsx';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { useWeightFactors } from '../../../../types/settings/WeightFactors/useWeightFactors.tsx';

export default function MultipliersTab() {
  const { channel, environment, boat, multipliers } = useRiskSettings();
  const { t } = useTranslation('multipliersTab');
  const { GetMultiplierSettingsLabel } = useMultiplierSettings();
  const { GetBoatSpeedAndWindSpeedLabel } = useBoatSpeedAndWindSpeed();
  const { GetBoatSpeedAndChannelEdgeLabel } = useBoatSpeedAndChannelEdge();
  const { GetWeightFactorsLabel } = useWeightFactors();

  return (
    <Grid container size={10}>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText
          label={GetMultiplierSettingsLabel(
            MultiplierSettingField.weight_factors
          )}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id={'weight-channel'}
          label={GetWeightFactorsLabel(WeightFactorsField.channel)}
          step={1}
          value={multipliers.weight_factors.channel}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-visibility"
          label={GetWeightFactorsLabel(WeightFactorsField.reduced_visibility)}
          step={1}
          value={multipliers.weight_factors.reduced_visibility}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-light-pollution"
          label={GetWeightFactorsLabel(WeightFactorsField.light_pollution)}
          step={1}
          value={multipliers.weight_factors.light_pollution}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id={'weight-bend'}
          label={GetWeightFactorsLabel(WeightFactorsField.bend)}
          step={1}
          value={multipliers.weight_factors.bend}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id={'weight-s-bend'}
          label={GetWeightFactorsLabel(WeightFactorsField.s_bend)}
          step={1}
          value={multipliers.weight_factors.s_bend}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-u-bend"
          label={GetWeightFactorsLabel(WeightFactorsField.u_bend)}
          step={1}
          value={multipliers.weight_factors.u_bend}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-traffic-complexity"
          label={GetWeightFactorsLabel(WeightFactorsField.traffic_complexity)}
          step={1}
          value={multipliers.weight_factors.traffic_complexity}
        />
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>

      <Grid size={10}>
        <CustomText
          label={GetMultiplierSettingsLabel(
            MultiplierSettingField.channel_depth
          )}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={2}>
        <CustomTooltip>
          <Trans ns="multipliersTab" i18nKey="ChannelDepthTooltip">
            {{ boat }}
          </Trans>
        </CustomTooltip>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier
          id={`channel-depth-deep-${channel.type}`}
          value={multipliers.channel_depth[channel.type].deep}
        >
          <Trans
            ns="multipliersTab"
            i18nKey="ChannelDepthAtLeast"
            values={{ draft: 1.5 * boat.draft }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier
          id={`channel-depth-medium-${channel.type}`}
          value={multipliers.channel_depth[channel.type].medium}
        >
          <Trans
            ns="multipliersTab"
            i18nKey="ChannelDepthBelow"
            values={{ draft: 1.5 * boat.draft }}
          />
        </CustomRangeMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomRangeMultiplier
          id={`channel-depth-shallow-${channel.type}`}
          value={multipliers.channel_depth[channel.type].shallow}
        >
          <Trans
            ns="multipliersTab"
            i18nKey="ChannelDepthBelow"
            values={{
              draft:
                channel.type === ChannelType.INNER
                  ? 1.15 * boat.draft
                  : 1.25 * boat.draft,
            }}
          />
        </CustomRangeMultiplier>
      </Grid>

      <Grid size={10}>
        <CustomText
          style="big"
          label={GetMultiplierSettingsLabel(
            MultiplierSettingField.channel_edge
          )}
          textAlign="center"
        />
      </Grid>
      <Grid size={2}>
        <CustomTooltip>
          <Trans ns="multipliersTab" i18nKey="ChannelEdgeMultiplierTooltip" />
        </CustomTooltip>
      </Grid>
      <Grid size={12}>
        <CustomNumber
          id={`edge_${boat.speed}_${channel.channel_edge}`}
          label={GetBoatSpeedAndChannelEdgeLabel(
            boat.speed,
            channel.channel_edge
          )}
          value={multipliers.channel_edge[boat.speed][channel.channel_edge]}
        />
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={10}>
        <CustomText
          label={GetMultiplierSettingsLabel(MultiplierSettingField.wind_speed)}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={2}>
        <CustomTooltip>
          <Trans ns="multipliersTab" i18nKey="WindSpeedMultiplierTooltip" />
        </CustomTooltip>
      </Grid>
      <Grid size={12}>
        <CustomNumber
          id={`wind_${boat.speed}_${environment.wind_speed}`}
          label={GetBoatSpeedAndWindSpeedLabel(
            boat.speed,
            environment.wind_speed
          )}
          value={multipliers.wind_speed[boat.speed][environment.wind_speed]}
        />
      </Grid>
    </Grid>
  );
}
