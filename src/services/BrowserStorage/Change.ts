import { ReactElement } from 'react';
import { RiskSettings } from '../../types/settings/RiskSettings/RiskSettings.tsx';

export type Change = {
  readonly name: ReactElement | string;
  readonly value: (settings: RiskSettings) => any;
};
