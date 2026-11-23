import { TextField } from '@mui/material';
import { ReactNode } from 'react';

type Props = {
  readonly id: string;
  readonly label?: string | ReactNode;
  readonly value?: number;
  readonly setValue?: (value?: number) => void;
  readonly step?: number;
  readonly minValue?: number;
  readonly maxValue?: number;
  readonly disabled?: boolean;
  readonly textAlign?: 'center';
};

export default function CustomNumber({
  id,
  label,
  value,
  setValue,
  step = 0.01,
  minValue = 0,
  maxValue = Number.MAX_SAFE_INTEGER,
  disabled = false,
  textAlign = undefined,
}: Props) {
  const isDisabled = !!disabled || typeof setValue === 'undefined';
  const isUndefined = typeof value === 'undefined';

  function updateNumber(value?: number) {
    if (!setValue) return;
    if (typeof value === 'undefined') {
      setValue(undefined);
    } else if (value < minValue) {
      setValue(minValue);
    } else if (value > maxValue) {
      setValue(maxValue);
    } else {
      setValue(value);
    }
  }

  return (
    <TextField
      id={id}
      data-cy-id={`${id}-input`}
      label={label ?? undefined}
      disabled={isDisabled}
      error={false}
      size="small"
      fullWidth
      sx={{
        input: {
          textAlign,
        },
      }}
      slotProps={{
        htmlInput: {
          step,
        },
      }}
      type={isDisabled || isUndefined ? 'text' : 'number'}
      value={isUndefined ? '' : value}
      onChange={(e) => {
        if (e.target.value === '') {
          updateNumber(undefined);
        } else {
          updateNumber(Number(e.target.value));
        }
      }}
    />
  );
}
