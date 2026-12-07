import { useTranslation } from 'react-i18next';
import { BoatSpeed } from '../BoatSpeed/BoatSpeed.ts';
import { ChannelEdge } from '../ChannelEdge/ChannelEdge.ts';

export function useBoatSpeedAndChannelEdge() {
  const { t } = useTranslation('values');

  function GetBoatSpeedAndChannelEdgeLabel(
    boatSpeed: BoatSpeed,
    channelEdge: ChannelEdge
  ): string {
    return t(`BoatSpeedAndChannelEdge.${boatSpeed}.${channelEdge}`);
  }

  return { GetBoatSpeedAndChannelEdgeLabel };
}
