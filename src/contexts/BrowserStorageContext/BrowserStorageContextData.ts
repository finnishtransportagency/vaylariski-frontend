import { RiskSettings } from '../../types/RiskSettings.ts';

export type BrowserStorageContextData = {
  readonly name: string;
  readonly inUse: boolean;
  readonly date?: Date;
  readonly settings: RiskSettings;
};
