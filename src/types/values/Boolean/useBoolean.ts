import { useTranslation } from 'react-i18next';

export function useBoolean() {
  const { t } = useTranslation('values');

  function GetBooleanValue(columnKey: boolean): string {
    return t(`Boolean.${columnKey ? 'true' : 'false'}`);
  }

  return { GetBooleanValue };
}
