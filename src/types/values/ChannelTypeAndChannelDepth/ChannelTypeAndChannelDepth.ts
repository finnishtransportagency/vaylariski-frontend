import { ChannelType } from '../ChannelType/ChannelType.ts';
import { ChannelDepth } from '../ChannelDepth/ChannelDepth.ts';

export type ChannelTypeAndChannelDepth = Record<
  ChannelType,
  Record<ChannelDepth, number>
>;
