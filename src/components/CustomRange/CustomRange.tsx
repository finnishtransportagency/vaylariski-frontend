import { ReactElement, ReactNode } from 'react';
import CustomNumber from '../CustomNumber/CustomNumber.tsx';
import { CustomText } from '../CustomText/CustomText.tsx';
import { Grid } from '@mui/material';
import { Trans } from 'react-i18next';

type Props = {
  readonly id: string;
  readonly unit: ReactElement;
  readonly comparison: 'below' | 'at_least';
  readonly limit: number;
  readonly minLimit?: number;
  readonly maxLimit?: number;
  readonly step?: number;
  readonly setLimit?: (limit: number) => void;
};

export function CustomRange({
  id,
  unit,
  comparison,
  limit,
  minLimit,
  maxLimit,
  step,
  setLimit,
}: Props) {
  let range: ReactNode;
  switch (comparison) {
    case 'below':
      range = (
        <Trans ns="customRange" i18nKey="RangeBelow" components={{ unit }} />
      );
      break;
    case 'at_least':
      range = (
        <Trans ns="customRange" i18nKey="RangeAtLeast" components={{ unit }} />
      );
      break;
  }
  return (
    <Grid container size={12}>
      <Grid size={2} />
      <Grid size={3.5}>
        <CustomText style="medium" textAlign="center">
          {range}
        </CustomText>
      </Grid>
      <Grid size={3.5}>
        <CustomNumber
          id={id}
          value={limit}
          minValue={minLimit}
          maxValue={maxLimit}
          step={step}
          setValue={(lim) => typeof lim !== 'undefined' && setLimit?.(lim)}
          disabled={!setLimit}
          textAlign="center"
        />
      </Grid>
      <Grid size={2} />
    </Grid>
  );
}
