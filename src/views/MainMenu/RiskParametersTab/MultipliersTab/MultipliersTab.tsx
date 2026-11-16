import { Grid } from '@mui/material';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import CustomNumber from '../../../../components/CustomNumber/CustomNumber.tsx';

import { Divider } from '@mui/material';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { CustomTooltip } from '../../../../components/CustomTooltip/CustomTooltip.tsx';
import { CustomRangeMultiplier } from '../../../../components/CustomRangeMultiplier/CustomRangeMultiplier.tsx';
import { useTypes } from '../../../../types/useTypes.tsx';
import { Trans, useTranslation } from 'react-i18next';
import { ChannelType } from '../../../../types/ChannelType.ts';

export default function MultipliersTab() {
  const { channel, environment, boat, multipliers } = useRiskSettings();
  const { t } = useTranslation('multipliersTab');
  const { type, ChannelEdgeMultiplierToString, WindSpeedMultiplierToString } =
    useTypes();

  return (
    <Grid container size={10}>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>
      <Grid size={12}>
        <CustomText
          label={type('WeightFactorsTitle')}
          style="big"
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id={'weight-channel'}
          label={type(`WeightFactorsShort.channel`)}
          step={1}
          value={multipliers.weight_factors.channel}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-visibility"
          label={type(`WeightFactorsShort.reduced_visibility`)}
          step={1}
          value={multipliers.weight_factors.reduced_visibility}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-light-pollution"
          label={type(`WeightFactorsShort.light_pollution`)}
          step={1}
          value={multipliers.weight_factors.light_pollution}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id={'weight-bend'}
          label={type(`WeightFactorsShort.bend`)}
          step={1}
          value={multipliers.weight_factors.bend}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id={'weight-s-bend'}
          label={type(`WeightFactorsShort.s_bend`)}
          step={1}
          value={multipliers.weight_factors.s_bend}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-u-bend"
          label={type(`WeightFactorsShort.u_bend`)}
          step={1}
          value={multipliers.weight_factors.u_bend}
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-traffic-complexity"
          label={type(`WeightFactorsShort.traffic_complexity`)}
          step={1}
          value={multipliers.weight_factors.traffic_complexity}
        />
      </Grid>
      <Grid size={12}>
        <Divider orientation="horizontal" />
      </Grid>

      <Grid size={10}>
        <CustomText
          label={t(`ChannelDepthTitle.${channel.type}`)}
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
          label={type('ChannelEdgeMultiplierTitle')}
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
          label={ChannelEdgeMultiplierToString(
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
          label={type('WindSpeedMultiplierTitle')}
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
          label={WindSpeedMultiplierToString(
            boat.speed,
            environment.wind_speed
          )}
          value={multipliers.wind_speed[boat.speed][environment.wind_speed]}
        />
      </Grid>
    </Grid>
  );
}
