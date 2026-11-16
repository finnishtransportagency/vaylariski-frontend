import { WayareaProperty } from './WayareaProperty.ts';

export type WayareaProperties = {
  readonly [WayareaProperty.GDO_GID]: number;
  readonly [WayareaProperty.VAYLAT]: number;
};
