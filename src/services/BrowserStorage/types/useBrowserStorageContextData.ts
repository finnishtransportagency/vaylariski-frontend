import { useTranslation } from 'react-i18next';
import { BrowserStorageContextData } from '../../../contexts/BrowserStorageContext/BrowserStorageContextData.ts';
import { BrowserStorageContents } from './BrowserStorageContents.ts';

export function isBrowserStorageContents(
  value?: unknown
): value is BrowserStorageContents {
  if (typeof value === 'undefined') return false;
  const contents = value as BrowserStorageContents;
  if (typeof contents.name !== 'string') return false;
  if (typeof contents.date !== 'string') return false;
  return true;
}

export function useBrowserStorageContextData() {
  const { t } = useTranslation('browserStorage');

  function GetBrowserSettingsContextDataLabel(
    option: BrowserStorageContextData
  ): string {
    return !!option.date
      ? t('BrowserSettingsContextData', {
          name: option.name,
          date: option.date,
        })
      : t('BrowserSettingsContextDataNoDate', {
          name: option.name,
        });
  }

  return { GetBrowserSettingsContextDataLabel };
}
