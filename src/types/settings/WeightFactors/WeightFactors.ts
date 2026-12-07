export type WeightFactors = {
  readonly [WeightFactorsField.channel]: number;
  readonly [WeightFactorsField.bend]: number;
  readonly [WeightFactorsField.s_bend]: number;
  readonly [WeightFactorsField.u_bend]: number;
  readonly [WeightFactorsField.traffic_complexity]: number;
  readonly [WeightFactorsField.reduced_visibility]: number;
  readonly [WeightFactorsField.light_pollution]: number;
};

export enum WeightFactorsField {
  channel = 'channel',
  bend = 'bend',
  s_bend = 's_bend',
  u_bend = 'u_bend',
  traffic_complexity = 'traffic_complexity',
  reduced_visibility = 'reduced_visibility',
  light_pollution = 'light_pollution',
}
