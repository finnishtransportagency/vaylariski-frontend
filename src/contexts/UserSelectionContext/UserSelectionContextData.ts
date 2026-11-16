import { DefaultShip } from '../../types/DefaultShip.ts';

export type UserSelectionContextData = {
  readonly selectedRiskPointIndex?: number;
  readonly selectedDefaultShip?: DefaultShip;
};
