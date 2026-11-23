import { useTranslation } from 'react-i18next';
import { ChannelTrafficVolume } from './ChannelTrafficVolume.ts';

export function useChannelTrafficVolume() {
  const { t } = useTranslation('values');

  function GetChannelTrafficVolumeValue(
    columnKey: ChannelTrafficVolume
  ): string {
    return t(`ChannelTrafficVolume.${columnKey}`);
  }

  return { GetChannelTrafficVolumeValue };
}
