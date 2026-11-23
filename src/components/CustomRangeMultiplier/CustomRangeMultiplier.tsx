import { Grid } from '@mui/material';
import CustomNumber from '../CustomNumber/CustomNumber.tsx';
import { CustomText } from '../CustomText/CustomText.tsx';
import { ReactNode } from 'react';

type Props = {
  readonly id: string;
  readonly value: number;
  readonly children: ReactNode;
  readonly setValue?: (value: number) => void;
};

export function CustomRangeMultiplier({
  id,
  value,
  children,
  setValue,
}: Props) {
  return (
    <Grid container size={12}>
      <Grid size={3}>
        <CustomNumber
          id={id}
          value={value}
          setValue={(value) =>
            typeof value !== 'undefined' && setValue?.(value)
          }
          disabled={!setValue}
          textAlign="center"
        />
      </Grid>
      <Grid size={0.5}>
        <CustomText label=": " style="medium" textAlign="center" />
      </Grid>
      <Grid size={8.5}>
        <CustomText label={children} style="medium" textAlign="center" />
      </Grid>
    </Grid>
  );
}
