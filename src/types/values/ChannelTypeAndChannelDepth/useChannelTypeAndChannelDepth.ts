import { useTranslation } from 'react-i18next';
import { ChannelDepth } from '../ChannelDepth/ChannelDepth.ts';
import { ChannelType } from '../ChannelType/ChannelType.ts';

export function useChannelTypeAndChannelDepth() {
  const { t } = useTranslation('values');

  function GetChannelTypeAndChannelDepthLabel(
    channelType: ChannelType,
    channelDepth: ChannelDepth
  ): string {
    return t(`ChannelTypeAndChannelDepth.${channelType}.${channelDepth}`);
  }

  return { GetChannelTypeAndChannelDepthLabel };
}
