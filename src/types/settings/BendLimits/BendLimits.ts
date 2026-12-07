export type BendLimits = {
  readonly [BendLimitsField.item1]: number;
  readonly [BendLimitsField.item2]: number;
  readonly [BendLimitsField.item3]: number;
  readonly [BendLimitsField.item4]: number;
};

export enum BendLimitsField {
  item1 = 1,
  item2 = 2,
  item3 = 3,
  item4 = 4,
}
