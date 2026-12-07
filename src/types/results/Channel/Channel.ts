export type Channel = {
  readonly [ChannelField.GDO_GID]: number;
  readonly [ChannelField.VAYLAT]: number;
};

export enum ChannelField {
  GDO_GID = 'GDO_GID',
  VAYLAT = 'VAYLAT',
}
