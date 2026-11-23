import { useTranslation } from 'react-i18next';

export function useOptional() {
  const { t } = useTranslation('values');

  function GetOptionalValue<T, V>(
    getLabel: (value: T) => V,
    value?: T
  ): V | string {
    return !!value ? getLabel(value) : t('OptionalNone');
  }

  return { GetOptionalValue };
}
