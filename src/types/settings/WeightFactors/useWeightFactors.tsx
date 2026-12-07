import { Trans } from 'react-i18next';
import { Change } from '../../../services/BrowserStorage/Change.ts';
import { WeightFactorsField } from './WeightFactors.ts';
import { useNumber } from '../../values/Number/useNumber.ts';

export function useWeightFactors() {
  const { GetNumberValue } = useNumber();

  function GetWeightFactorsLabel(columnKey: WeightFactorsField) {
    return <Trans ns="types" i18nKey={`WeightFactors.${columnKey}`} />;
  }

  function GetWeightFactorsChanges(): Change[] {
    return [
      {
        name: GetWeightFactorsLabel(WeightFactorsField.channel),
        value: (s) => GetNumberValue(s.multipliers.weight_factors.channel),
      },
      {
        name: GetWeightFactorsLabel(WeightFactorsField.bend),
        value: (s) => GetNumberValue(s.multipliers.weight_factors.bend),
      },
      {
        name: GetWeightFactorsLabel(WeightFactorsField.s_bend),
        value: (s) => GetNumberValue(s.multipliers.weight_factors.s_bend),
      },
      {
        name: GetWeightFactorsLabel(WeightFactorsField.u_bend),
        value: (s) => GetNumberValue(s.multipliers.weight_factors.u_bend),
      },
      {
        name: GetWeightFactorsLabel(WeightFactorsField.traffic_complexity),
        value: (s) =>
          GetNumberValue(s.multipliers.weight_factors.traffic_complexity),
      },
      {
        name: GetWeightFactorsLabel(WeightFactorsField.reduced_visibility),
        value: (s) =>
          GetNumberValue(s.multipliers.weight_factors.reduced_visibility),
      },
      {
        name: GetWeightFactorsLabel(WeightFactorsField.light_pollution),
        value: (s) =>
          GetNumberValue(s.multipliers.weight_factors.light_pollution),
      },
    ];
  }

  return {
    GetWeightFactorsLabel,
    GetWeightFactorsChanges,
  };
}
