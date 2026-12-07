import { useTranslation } from 'react-i18next';
import { ChannelBottom } from './ChannelBottom.ts';

export function useChannelBottom() {
  const { t } = useTranslation('values');

  function GetChannelBottomValue(columnKey: ChannelBottom): string {
    return t(`ChannelBottom.${columnKey}`);
  }

  return { GetChannelBottomValue };
}
