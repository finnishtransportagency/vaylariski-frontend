import { TextField } from '@mui/material';
import { ReactElement } from 'react';

type Props = {
  readonly id: string;
  readonly label: ReactElement;
  readonly value?: string;
};

export function CustomReadOnlyTextField({ id, label, value }: Props) {
  return (
    <TextField
      id={id}
      label={label}
      defaultValue={value ?? '-'}
      slotProps={{ input: { readOnly: true } }}
    />
  );
}
