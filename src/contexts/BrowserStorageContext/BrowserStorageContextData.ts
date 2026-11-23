import { RiskSettings } from '../../types/settings/RiskSettings/RiskSettings.tsx';

export type BrowserStorageContextData = {
  readonly name: string;
  readonly inUse: boolean;
  readonly date?: Date;
  readonly settings: RiskSettings;
};
