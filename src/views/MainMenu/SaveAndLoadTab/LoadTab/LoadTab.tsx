import { Grid } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import CustomSelect from '../../../../components/CustomSelect/CustomSelect.tsx';
import StorageChanges from '../../../../services/BrowserStorage/StorageChanges.tsx';
import useBrowserStorage from '../../../../services/BrowserStorage/useBrowserStorage.ts';
import { CustomTextButton } from '../../../../components/CustomButton/CustomTextButton.tsx';
import { useBrowserStorageContextData } from '../../../../services/BrowserStorage/types/useBrowserStorageContextData.ts';

export default function LoadTab() {
  const { t } = useTranslation('loadTab');
  const { current, options, restoreSettings } = useBrowserStorage();
  const [selected, setSelected] = useState<string>(current.name);
  const { GetBrowserSettingsContextDataLabel } = useBrowserStorageContextData();

  return (
    <Grid container size={12} spacing={1}>
      <Grid size={12}>
        <CustomSelect<string>
          id="load-storage"
          label={t('Select')}
          options={options.map((option) => ({
            value: option.name,
            label: GetBrowserSettingsContextDataLabel(option),
          }))}
          value={selected}
          onChange={(value) => {
            if (!!value) {
              setSelected(value);
            }
          }}
        />
      </Grid>
      <Grid size={12}>
        <CustomTextButton
          type="submit"
          label={t('Load')}
          disabled={!selected}
          variant="contained"
          onClick={() => {
            if (selected) {
              restoreSettings(selected);
            }
          }}
        />
      </Grid>

      <Grid size={12}>
        <StorageChanges
          collection={options.find((option) => option.name === selected)}
        />
      </Grid>
    </Grid>
  );
}
