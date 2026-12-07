import { useTranslation } from 'react-i18next';
import CustomTabs from '../../../components/CustomTab/CustomTabs.tsx';
import DiagramTab from './DiagramTab/DiagramTab.tsx';

import TableTab from './TableTab/TableTab.tsx';

export default function ResultsTab() {
  const { t } = useTranslation('resultsTab');

  return (
    <CustomTabs
      style="riv"
      tabs={[
        {
          label: t('TableTab'),
          content: <TableTab />,
        },
        {
          label: t('DiagramTab'),
          content: <DiagramTab />,
        },
      ]}
    />
  );
}
