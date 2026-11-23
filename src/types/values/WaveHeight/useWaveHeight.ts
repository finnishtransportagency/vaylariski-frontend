import { useTranslation } from 'react-i18next';
import { WaveHeight } from './WaveHeight.ts';

export function useWaveHeight() {
  const { t } = useTranslation('values');

  function GetWaveHeightValue(columnKey: WaveHeight): string {
    return t(`WaveHeight.${columnKey}`);
  }

  return { GetWaveHeightValue };
}
