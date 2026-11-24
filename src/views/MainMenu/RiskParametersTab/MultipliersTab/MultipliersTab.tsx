import { Divider } from '@mui/material';
import { Grid } from '@mui/material';
import { Trans } from 'react-i18next';

import CustomNumber from '../../../../components/CustomNumber/CustomNumber.tsx';
import { ChannelType } from '../../../../types/values/ChannelType/ChannelType.ts';
import { CustomMultiplier } from '../../../../components/CustomMultiplier/CustomMultiplier.tsx';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';
import { CustomTooltip } from '../../../../components/CustomTooltip/CustomTooltip.tsx';
import { MultiplierSettingField } from '../../../../types/settings/MultiplierSettings/MultiplierSettings.ts';
import { WeightFactorsField } from '../../../../types/settings/WeightFactors/WeightFactors.ts';
import { useBoatSpeedAndChannelEdge } from '../../../../types/values/BoatSpeedAndChannelEdge/useBoatSpeedAndChannelEdge.ts';
import { useBoatSpeedAndWindSpeed } from '../../../../types/values/BoatSpeedAndWindSpeed/useBoatSpeedAndWindSpeed.ts';
import { useMultiplierSettings } from '../../../../types/settings/MultiplierSettings/useMultiplierSettings.tsx';
import { useRiskSettings } from '../../../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { useWeightFactors } from '../../../../types/settings/WeightFactors/useWeightFactors.tsx';
import { useNumber } from '../../../../types/values/Number/useNumber.ts';
import { ChannelDepth } from '../../../../types/values/ChannelDepth/ChannelDepth.ts';
import { BoatSpeed } from '../../../../types/values/BoatSpeed/BoatSpeed.ts';
import { ChannelEdge } from '../../../../types/values/ChannelEdge/ChannelEdge.ts';
import { WindSpeed } from '../../../../types/values/WindSpeed/WindSpeed.ts';

export default function MultipliersTab() {
  const { channel, environment, boat, multipliers, setMultiplierSettings } =
    useRiskSettings();
  const { GetMultiplierSettingsLabel } = useMultiplierSettings();
  const { GetBoatSpeedAndWindSpeedLabel } = useBoatSpeedAndWindSpeed();
  const { GetBoatSpeedAndChannelEdgeLabel } = useBoatSpeedAndChannelEdge();
  const { GetWeightFactorsLabel } = useWeightFactors();
  const { RoundNumber } = useNumber();

  function setWeight(field: WeightFactorsField, value?: number) {
    if (typeof value === 'undefined') return;
    setMultiplierSettings({
      ...multipliers,
      [MultiplierSettingField.weight_factors]: {
        ...multipliers[MultiplierSettingField.weight_factors],
        [field]: value,
      },
    });
  }

  function setChannelDepth(
    type: ChannelType,
    depth: ChannelDepth,
    value: number
  ) {
    setMultiplierSettings({
      ...multipliers,
      [MultiplierSettingField.channel_depth]: {
        ...multipliers[MultiplierSettingField.channel_depth],
        [type]: {
          ...multipliers[MultiplierSettingField.channel_depth][type],
          [depth]: value,
        },
      },
    });
  }

  function setChannelEdge(speed: BoatSpeed, edge: ChannelEdge, value?: number) {
    {
      if (typeof value === 'undefined') return;
      setMultiplierSettings({
        ...multipliers,
        [MultiplierSettingField.channel_edge]: {
          ...multipliers[MultiplierSettingField.channel_edge],
          [speed]: {
            ...multipliers[MultiplierSettingField.channel_edge][speed],
            [edge]: value,
          },
        },
      });
    }
  }

  function setWindSpeed(speed: BoatSpeed, wind: WindSpeed, value?: number) {
    {
      if (typeof value === 'undefined') return;
      setMultiplierSettings({
        ...multipliers,
        [MultiplierSettingField.wind_speed]: {
          ...multipliers[MultiplierSettingField.wind_speed],
          [speed]: {
            ...multipliers[MultiplierSettingField.wind_speed][speed],
            [wind]: value,
          },
        },
      });
    }
  }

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
          value={multipliers.weight_factors.channel}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(channel) => setWeight(WeightFactorsField.channel, channel)}
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-visibility"
          label={GetWeightFactorsLabel(WeightFactorsField.reduced_visibility)}
          value={multipliers.weight_factors.reduced_visibility}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(reduced_visibility) =>
            setWeight(WeightFactorsField.reduced_visibility, reduced_visibility)
          }
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-light-pollution"
          label={GetWeightFactorsLabel(WeightFactorsField.light_pollution)}
          value={multipliers.weight_factors.light_pollution}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(light_pollution) =>
            setWeight(WeightFactorsField.light_pollution, light_pollution)
          }
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id={'weight-bend'}
          label={GetWeightFactorsLabel(WeightFactorsField.bend)}
          value={multipliers.weight_factors.bend}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(bend) => setWeight(WeightFactorsField.bend, bend)}
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id={'weight-s-bend'}
          label={GetWeightFactorsLabel(WeightFactorsField.s_bend)}
          value={multipliers.weight_factors.s_bend}
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(s_bend) => setWeight(WeightFactorsField.s_bend, s_bend)}
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-u-bend"
          label={GetWeightFactorsLabel(WeightFactorsField.u_bend)}
          step={0.01}
          minValue={0}
          maxValue={1000}
          value={multipliers.weight_factors.u_bend}
          setValue={(u_bend) => setWeight(WeightFactorsField.u_bend, u_bend)}
          textAlign="center"
        />
      </Grid>
      <Grid size={4}>
        <CustomNumber
          id="weight-traffic-complexity"
          label={GetWeightFactorsLabel(WeightFactorsField.traffic_complexity)}
          step={0.01}
          minValue={0}
          maxValue={1000}
          value={multipliers.weight_factors.traffic_complexity}
          setValue={(traffic_complexity) =>
            setWeight(WeightFactorsField.traffic_complexity, traffic_complexity)
          }
          textAlign="center"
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
        <CustomMultiplier
          id={`channel-depth-deep-${channel.type}`}
          value={multipliers.channel_depth[channel.type].deep}
          setValue={(deep) =>
            setChannelDepth(channel.type, ChannelDepth.deep, deep)
          }
        >
          <CustomText
            label={
              <Trans
                ns="multipliersTab"
                i18nKey="ChannelDepthAtLeast"
                values={{ draft: RoundNumber(1.5 * boat.draft) }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id={`channel-depth-medium-${channel.type}`}
          value={multipliers.channel_depth[channel.type].medium}
          setValue={(medium) =>
            setChannelDepth(channel.type, ChannelDepth.medium, medium)
          }
        >
          <CustomText
            label={
              <Trans
                ns="multipliersTab"
                i18nKey="ChannelDepthBelow"
                values={{ draft: RoundNumber(1.5 * boat.draft) }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
      </Grid>
      <Grid size={12}>
        <CustomMultiplier
          id={`channel-depth-shallow-${channel.type}`}
          value={multipliers.channel_depth[channel.type].shallow}
          setValue={(shallow) =>
            setChannelDepth(channel.type, ChannelDepth.shallow, shallow)
          }
        >
          <CustomText
            label={
              <Trans
                ns="multipliersTab"
                i18nKey="ChannelDepthBelow"
                values={{
                  draft:
                    channel.type === ChannelType.INNER
                      ? RoundNumber(1.15 * boat.draft)
                      : RoundNumber(1.25 * boat.draft),
                }}
              />
            }
            style="medium"
            textAlign="center"
          />
        </CustomMultiplier>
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
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(value) =>
            setChannelEdge(boat.speed, channel.channel_edge, value)
          }
          textAlign="center"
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
          step={0.01}
          minValue={0}
          maxValue={1000}
          setValue={(value) =>
            setWindSpeed(boat.speed, environment.wind_speed, value)
          }
          textAlign="center"
        />
      </Grid>
    </Grid>
  );
}
