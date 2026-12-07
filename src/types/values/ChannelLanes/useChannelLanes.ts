import { useTranslation } from 'react-i18next';
import { ChannelLanes } from './ChannelLanes.ts';

export function useChannelLanes() {
  const { t } = useTranslation('values');

  function GetChannelLanesValue(columnKey: ChannelLanes): string {
    return t(`ChannelLanes.${columnKey}`);
  }

  return { GetChannelLanesValue };
}
