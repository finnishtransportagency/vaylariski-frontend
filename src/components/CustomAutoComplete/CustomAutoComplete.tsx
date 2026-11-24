import { Autocomplete, TextField } from '@mui/material';
import { ReactElement, useEffect, useState } from 'react';

type Props<T> = {
  readonly id: string;
  readonly title: ReactElement | string;
  readonly options: T[];
  readonly selected: T | undefined;
  readonly getLabel: (item?: T) => string;
  readonly getValue: (item?: T) => string;
  readonly setSelected: (item?: T) => void;
  readonly error?: boolean;
  readonly helperText?: string;
};

export default function CustomAutoComplete<T>({
  id,
  title,
  options,
  selected,
  getLabel,
  getValue,
  setSelected,
  error = false,
  helperText,
}: Props<T>) {
  const [inputValue, setInputValue] = useState<string>(getValue(selected));

  useEffect(() => {
    setInputValue(getValue(selected));
  }, [selected]);

  return (
    <Autocomplete
      disablePortal
      size="small"
      id={id}
      data-cy-id={`${id}-input`}

      // Lower the component so its location matches that of selects
      sx={{ paddingTop: '0.5rem' }}

      renderInput={(params) => (
        <TextField
          {...params}
          error={error}
          helperText={error ? helperText : undefined}
          label={title}
        />
      )}

      options={options}
      getOptionLabel={(option: T) => getLabel(option)}

      // Value selected
      value={selected ?? null}
      onChange={(_, newValue: T | null) => {
        setSelected(newValue ?? undefined);
        setInputValue(getValue(newValue ?? undefined));
      }}

      // Value in the textbox
      inputValue={inputValue}
      onInputChange={(_, newValue, reason) => {
        if (reason === 'input') {
          setInputValue(newValue);
        }
      }}
    />
  );
}
