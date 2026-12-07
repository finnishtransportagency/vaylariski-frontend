import { ReactNode, useEffect } from 'react';
import useBrowserStorage from '../../services/BrowserStorage/useBrowserStorage.ts';
import { useRiskSettings } from '../RiskSettingsContext/RiskSettingsContext.tsx';
import { useBrowserStorageContext } from './BrowserStorageContext.tsx';

type Props = {
  readonly children: ReactNode;
};

export default function BrowserStorageRefresh({ children }: Props) {
  const { setRiskSettings } = useRiskSettings();
  const { contents, setContents } = useBrowserStorageContext();
  const { saveAllToBrowserStorage, loadAllFromBrowserStorage } =
    useBrowserStorage();

  useEffect(() => {
    // On first load
    const loadedContents = loadAllFromBrowserStorage();
    const currentSettings = loadedContents.find((content) => content.inUse);
    if (!!currentSettings) {
      setRiskSettings(currentSettings.settings);
    }
    setContents(loadedContents);
  }, []);

  useEffect(() => {
    saveAllToBrowserStorage(contents);
  }, [contents]);

  return <>{children}</>;
}
