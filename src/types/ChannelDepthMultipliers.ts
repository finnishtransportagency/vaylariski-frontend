import { ChannelType } from './ChannelType.ts';

export type ChannelDepthMultipliers = Record<
  ChannelType,
  {
    readonly deep: number;
    readonly medium: number;
    readonly shallow: number;
  }
>;
