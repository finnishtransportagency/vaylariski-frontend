import { Trans, useTranslation } from 'react-i18next';

import { BoatOption, BoatOptionField } from './BoatOption.ts';
import { useNumber } from '../../values/Number/useNumber.ts';
import { useOptional } from '../../values/Optional/useOptional.ts';

export function useBoatOption() {
  const { t } = useTranslation('types');
  const { GetOptionalValue } = useOptional();
  const { GetNumberValue } = useNumber();

  function GetBoatOptionLabel(columnKey: BoatOptionField) {
    return <Trans ns="types" i18nKey={`BoatOption.${columnKey}`} />;
  }

  function GetBoatOptionNameString(boatOption: BoatOption): string {
    return t('BoatOptionName', { boatOption });
  }

  function GetBoatOptionName(boatOption: BoatOption) {
    return (
      <Trans ns="types" i18nKey="BoatOptionName">
        {{ boatOption }}
      </Trans>
    );
  }

  function GetBoatOptionValue(
    columnKey: BoatOptionField,
    row: BoatOption
  ): string {
    switch (columnKey) {
      case BoatOptionField.VAY_NIMISU:
        return row[columnKey];
      case BoatOptionField.JNRO:
      case BoatOptionField.PITUUS:
      case BoatOptionField.LEVEYS:
      case BoatOptionField.SYVAYS:
        return GetNumberValue(row[columnKey]);
      case BoatOptionField.KOKO:
        return GetOptionalValue(GetNumberValue, row[columnKey]);
      case BoatOptionField.SELITE:
      case BoatOptionField.RUNKO_TKERROIN:
        return GetOptionalValue((val) => val, row[columnKey]);
    }
  }

  return {
    GetBoatOptionLabel,
    GetBoatOptionNameString,
    GetBoatOptionName,
    GetBoatOptionValue,
  };
}
