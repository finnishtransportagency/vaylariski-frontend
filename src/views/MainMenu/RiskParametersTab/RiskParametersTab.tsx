import BoatTab from './BoatTab/BoatTab.tsx';
import ChannelTab from './ChannelTab/ChannelTab.tsx';
import EnvironmentTab from './EnvironmentTab/EnvironmentTab.tsx';
import MultipliersTab from './MultipliersTab/MultipliersTab.tsx';
import BendTab from './BendTab/BendTab.tsx';
import CustomTabs from '../../../components/CustomTab/CustomTabs.tsx';
import { useTranslation } from 'react-i18next';

export default function RiskParametersTab() {
  const { t } = useTranslation('riskParametersTab');

  return (
    <CustomTabs
      style="inner"
      tabs={[
        {
          label: t('ChannelTab'),
          content: <ChannelTab />,
        },
        {
          label: t('BoatTab'),
          content: <BoatTab />,
        },
        {
          label: t('EnvironmentTab'),
          content: <EnvironmentTab />,
        },
        {
          label: t('MultipliersTab'),
          content: <MultipliersTab />,
        },
        {
          label: t('BendTab'),
          content: <BendTab />,
        },
        // {
        //   label: t('OverrideTab'),
        //   content: <OverrideTab values={input} onChange={() => {}} />,
        // },
      ]}
    />
  );
}
