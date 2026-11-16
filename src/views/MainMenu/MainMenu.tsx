import SaveAndLoadTab from './SaveAndLoadTab/SaveAndLoadTab.tsx';
import RiskParametersTab from './RiskParametersTab/RiskParametersTab.tsx';
import CustomTabs from '../../components/CustomTab/CustomTabs.tsx';
import styles from './MainMenu.module.css';
import { useEffect } from 'react';
import useBackend from '../../services/Backend/useBackend.ts';
import ResultsTab from './ResultsTab/ResultsTab.tsx';
import { CustomTextButton } from '../../components/CustomButton/CustomTextButton.tsx';
import { useRiskSettings } from '../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useTypes } from '../../types/useTypes.tsx';

export default function MainMenu() {
  const { t } = useTranslation('mainMenu');
  const { WayareaNameToString } = useTypes();
  const { channel } = useRiskSettings();
  const { refreshMainPage, calculateRisks } = useBackend();

  useEffect(() => {
    (async () => {
      await refreshMainPage();
    })();
  }, []);

  return (
    <Grid container size={12} className={styles.mainMenu}>
      <Grid size={12} className={styles.tabArea}>
        <CustomTabs
          style="main"
          tabs={[
            { label: t('RiskParametersTab'), content: <RiskParametersTab /> },
            { label: t('SaveAndLoadTab'), content: <SaveAndLoadTab /> },
            { label: t('ResultsTab'), content: <ResultsTab /> },
          ]}
        />
      </Grid>
      <Grid
        size={12}
        className={styles.submitArea}
        sx={{ justifyContent: 'center', alignItems: 'center' }}
      >
        <CustomTextButton
          className={styles.submitButton}
          type="submit"
          label={
            channel.selected_channel
              ? t('SubmitChannel', {
                  name: WayareaNameToString(channel.selected_channel),
                })
              : t('SubmitNoChannel')
          }
          onClick={async () => await calculateRisks()}
          disabled={!channel.selected_channel}
        />
      </Grid>
    </Grid>
  );
}
