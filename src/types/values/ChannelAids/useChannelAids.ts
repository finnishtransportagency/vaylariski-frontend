import { useTranslation } from 'react-i18next';
import { ChannelAids } from './ChannelAids.ts';

export function useChannelAids() {
  const { t } = useTranslation('values');

  function GetChannelAidsValue(columnKey: ChannelAids): string {
    return t(`ChannelAids.${columnKey}`);
  }

  return { GetChannelAidsValue };
}
