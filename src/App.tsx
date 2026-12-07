import { createTheme, Grid, ThemeProvider } from '@mui/material';

import { CSSColorCode } from './types/values/CSSColorCode.ts';
import Main from './views/Main.tsx';
import { NotificationProvider } from './contexts/NotificationContext/NotificationContext.tsx';
import { SpinnerProvider } from './contexts/SpinnerContext/SpinnerContext.tsx';
import { RiskSettingProvider } from './contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { ChannelProvider } from './contexts/ChannelContext/ChannelContext.tsx';
import { DefaultShipProvider } from './contexts/BoatContext/BoatContext.tsx';
import { WayareaProvider } from './contexts/WayareaContext/WayareaContext.tsx';
import { RiskProvider } from './contexts/RiskContext/RiskContext.tsx';
import { UserSelectionProvider } from './contexts/UserSelectionContext/UserSelectionContext.tsx';
import styles from './App.module.css';
import packageJson from '../package.json';
import { CustomTabProvider } from './contexts/CustomTabContext/CustomTabContext.tsx';
import { BrowserStorageProvider } from './contexts/BrowserStorageContext/BrowserStorageContext.tsx';
import { useTranslation } from 'react-i18next';

const theme = createTheme({
  palette: {
    primary: {
      main: CSSColorCode.BLUE_100,
      light: CSSColorCode.LIGHT_BLUE_100,
      dark: CSSColorCode.DARK_BLUE_100,
    },
    success: {
      main: CSSColorCode.GREEN_100,
      light: CSSColorCode.LIGHT_GREEN_100,
    },
    error: {
      main: CSSColorCode.RED_100,
    },
    info: {
      main: CSSColorCode.BLUE_100,
    },
  },
  typography: {
    fontFamily: `"Exo 2 Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue",
    sans-serif`,
  },
});

function App() {
  const { t } = useTranslation('app');

  return (
    <ThemeProvider theme={theme}>
      <div
        className={styles.App}
        style={{
          minWidth: 1210,
        }}
      >
        <header>
          <Grid container className={styles.AppHeader}>
            <Grid size={11}>
              <p className={styles.AppLogo}>
                <img
                  style={{ height: '1.5em' }}
                  src="/vaylariski_logo_no_text.png"
                  alt="logo"
                />
                {t('header')}
              </p>
            </Grid>
            <Grid
              size={1}
              sx={{ alignItems: 'center', justifyContent: 'right' }}
            >
              <h5>{t('version', { version: packageJson.version })}</h5>
            </Grid>
          </Grid>
        </header>
        <div className={styles.AppContent}>
          <RiskProvider>
            <RiskSettingProvider>
              <SpinnerProvider>
                <NotificationProvider>
                  <ChannelProvider>
                    <WayareaProvider>
                      <DefaultShipProvider>
                        <BrowserStorageProvider>
                          <UserSelectionProvider>
                            <CustomTabProvider>
                              <Main />
                            </CustomTabProvider>
                          </UserSelectionProvider>
                        </BrowserStorageProvider>
                      </DefaultShipProvider>
                    </WayareaProvider>
                  </ChannelProvider>
                </NotificationProvider>
              </SpinnerProvider>
            </RiskSettingProvider>
          </RiskProvider>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
