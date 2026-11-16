import { ReactElement } from 'react';
import { RiskSettings } from '../../types/RiskSettings.ts';

export type Change = {
  readonly name: ReactElement | string;
  readonly value: (settings: RiskSettings) => any;
};
