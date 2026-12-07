import { useTranslation } from 'react-i18next';
import { ChannelEdge } from './ChannelEdge.ts';

export function useChannelEdge() {
  const { t } = useTranslation('values');

  function GetChannelEdgeValue(columnKey: ChannelEdge): string {
    return t(`ChannelEdge.${columnKey}`);
  }

  return { GetChannelEdgeValue };
}
