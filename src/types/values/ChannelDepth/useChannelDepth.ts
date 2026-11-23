import { useTranslation } from 'react-i18next';
import { ChannelDepth } from './ChannelDepth.ts';

export function useChannelDepth() {
  const { t } = useTranslation('values');

  function GetChannelDepthValue(columnKey: ChannelDepth) {
    return t(`ChannelDepth.${columnKey}`);
  }

  return { GetChannelDepthValue };
}
