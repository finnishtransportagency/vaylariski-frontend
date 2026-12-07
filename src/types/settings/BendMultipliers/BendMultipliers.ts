export type BendMultipliers = {
  readonly [BendMultipliersField.item1]: number;
  readonly [BendMultipliersField.item2]: number;
  readonly [BendMultipliersField.item3]: number;
  readonly [BendMultipliersField.item4]: number;
  readonly [BendMultipliersField.item5]: number;
};

export enum BendMultipliersField {
  item1 = 1,
  item2 = 2,
  item3 = 3,
  item4 = 4,
  item5 = 5,
}
