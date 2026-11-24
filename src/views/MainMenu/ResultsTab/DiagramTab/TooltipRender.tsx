import { useTranslation } from 'react-i18next';
import styles from './TooltipRender.module.css';
import { TooltipIndex, TooltipPayload } from 'recharts';
import { RiskField } from '../../../../types/results/Risk/Risk.ts';
import { ReactElement } from 'react';
import { useRisk } from '../../../../types/results/Risk/useRisk.tsx';
import { Card, Grid } from '@mui/material';
import { CustomText } from '../../../../components/CustomText/CustomText.tsx';

export type Props = {
  readonly active: boolean;
  readonly payload: TooltipPayload;
};

export default function TooltipRender({
  active,
  payload,
}: Props): ReactElement {
  if (!active) return <></>;
  const { t } = useTranslation('tooltipRender');
  const { GetRiskLabel, GetRiskValue } = useRisk();
  const value = payload?.[0]?.value;
  const data = payload?.[0]?.payload;
  if (!value || !data) return <></>;

  // This is built to match how the structure and styling works for a
  // recharts default tooltip
  return (
    <Card sx={{ width: '100%' }} className={styles.tooltipStyle}>
      <Grid container size={12}>
        <Grid size={6}>
          <CustomText style="big">
            {GetRiskLabel(RiskField.RISK_INDEX_SUM)}
          </CustomText>
        </Grid>
        <Grid size={6}>
          <CustomText style="big">
            {GetRiskValue(RiskField.RISK_INDEX_SUM, data)}
          </CustomText>
        </Grid>
        <Grid size={6}>
          <CustomText style="medium">
            {GetRiskLabel(RiskField.point_index)}
          </CustomText>
        </Grid>
        <Grid size={6}>
          <CustomText style="medium">
            {GetRiskValue(RiskField.point_index, data)}
          </CustomText>
        </Grid>
      </Grid>
    </Card>
  );
}
