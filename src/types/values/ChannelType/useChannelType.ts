import { useTranslation } from 'react-i18next';
import { ChannelType } from './ChannelType.ts';

export function useChannelType() {
  const { t } = useTranslation('values');

  function GetChannelTypeValue(columnKey: ChannelType): string {
    return t(`ChannelType.${columnKey}`);
  }

  return { GetChannelTypeValue };
}
