export type WayareaOption = {
  readonly [WayareaOptionField.VAYLAT]: number;
  readonly [WayareaOptionField.NIMIFI]: string;
};

export enum WayareaOptionField {
  VAYLAT = 'VAYLAT',
  NIMIFI = 'NIMIFI',
}
