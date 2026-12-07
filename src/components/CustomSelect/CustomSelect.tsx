import { MenuItem, TextField } from '@mui/material';
import { ReactNode } from 'react';

type Props<T> = {
  readonly id: string;
  readonly label: string | ReactNode;
  readonly options: {
    readonly value: T;
    readonly label: string | ReactNode;
  }[];
  readonly value?: T;
  readonly onChange: (value?: T) => void;
};

export default function CustomSelect<T>({
  id,
  label,
  options,
  value,
  onChange,
}: Props<T>) {
  return (
    <TextField
      onChange={(e) => {
        onChange(e.target.value as T);
      }}
      value={value}
      select
      label={label}
      fullWidth
      size="small"
      sx={{
        fontSize: 14,
      }}
    >
      {options.map((p) => (
        <MenuItem key={`${id}.${p.value}`} value={p.value as any}>
          {p.label}
        </MenuItem>
      ))}
    </TextField>
  );
}
