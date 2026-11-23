import { Trans } from 'react-i18next';

import { Channel, ChannelField } from './Channel.ts';
import { useNumber } from '../../values/Number/useNumber.ts';

export function useChannel() {
  const { GetNumberValue } = useNumber();

  function GetChannelLabel(columnKey: ChannelField) {
    return <Trans ns="types" i18nKey={`Channel.${columnKey}`} />;
  }

  function GetChannelValue(columnKey: ChannelField, row: Channel): string {
    switch (columnKey) {
      case ChannelField.GDO_GID:
      case ChannelField.VAYLAT:
        return GetNumberValue(row[columnKey]);
    }
  }

  return { GetChannelLabel, GetChannelValue };
}
