import { Trans, useTranslation } from 'react-i18next';

import { WayareaOption, WayareaOptionField } from './WayareaOption.ts';
import { useNumber } from '../../values/Number/useNumber.ts';

export function useWayareaOption() {
  const { t } = useTranslation('types');
  const { GetNumberValue } = useNumber();

  function GetWayareaOptionLabel(columnKey: WayareaOptionField) {
    return <Trans ns="types" i18nKey={`WayareaOption.${columnKey}`} />;
  }

  function GetWayareOptionName(wayareaOption: WayareaOption) {
    return (
      <Trans ns="types" i18nKey="WayareaOptionName">
        {{ wayareaOption }}
      </Trans>
    );
  }

  function GetWayareOptionNameString(wayareaOption: WayareaOption) {
    return t('WayareaOptionName', { wayareaOption });
  }

  function GetWayareaOptionValue(
    columnKey: WayareaOptionField,
    row: WayareaOption
  ): string {
    switch (columnKey) {
      case WayareaOptionField.VAYLAT:
        return GetNumberValue(row[columnKey]);
      case WayareaOptionField.NIMIFI:
        return row[columnKey];
    }
  }

  return {
    GetWayareaOptionLabel,
    GetWayareOptionName,
    GetWayareOptionNameString,
    GetWayareaOptionValue,
  };
}
