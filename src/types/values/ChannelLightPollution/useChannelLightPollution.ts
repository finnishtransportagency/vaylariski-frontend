import { useTranslation } from 'react-i18next';
import { ChannelLightPollution } from './ChannelLightPollution.ts';

export function useChannelLightPollution() {
  const { t } = useTranslation('values');

  function GetChannelLightPollutionValue(
    columnKey: ChannelLightPollution
  ): string {
    return t(`ChannelLightPollution.${columnKey}`);
  }

  return { GetChannelLightPollutionValue };
}
