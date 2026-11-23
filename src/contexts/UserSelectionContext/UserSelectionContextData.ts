import { BoatOption } from '../../types/results/BoatOption/BoatOption.tsx';

export type UserSelectionContextData = {
  readonly selectedRiskPointIndex?: number;
  readonly selectedDefaultShip?: BoatOption;
};
