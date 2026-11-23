import { useTranslation } from 'react-i18next';
import { ChannelTrafficComplexity } from './ChannelTrafficComplexity.ts';

export function useChannelTrafficComplexity() {
  const { t } = useTranslation('values');

  function GetChannelTrafficComplexityValue(
    columnKey: ChannelTrafficComplexity
  ): string {
    return t(`ChannelTrafficComplexity.${columnKey}`);
  }

  return { GetChannelTrafficComplexityValue };
}
