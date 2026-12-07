import { useTranslation } from 'react-i18next';
import CustomTabs from '../../../components/CustomTab/CustomTabs.tsx';
import LoadTab from './LoadTab/LoadTab.tsx';
import SaveTab from './SaveTab/SaveTab.tsx';

export default function SaveAndLoadTab() {
  const { t } = useTranslation('saveAndLoadTab');
  return (
    <CustomTabs
      style="inner"
      tabs={[
        {
          label: t('LoadTab'),
          content: <LoadTab />,
        },
        {
          label: t('SaveTab'),
          content: <SaveTab />,
        },
      ]}
    />
  );
}
