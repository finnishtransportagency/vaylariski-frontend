import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import Paper from '@mui/material/Paper';
import { CustomText } from '../../components/CustomText/CustomText.tsx';
import { useRiskSettings } from '../../contexts/RiskSettingsContext/RiskSettingsContext.tsx';
import { BrowserStorageContextData } from '../../contexts/BrowserStorageContext/BrowserStorageContextData.ts';
import { useTranslation } from 'react-i18next';
import { useRiskSettings as useRiskSettingsType } from '../../types/settings/RiskSettings/useRiskSettings.tsx';

type Props = {
  readonly collection?: BrowserStorageContextData;
};

export default function StorageChanges({ collection }: Props) {
  if (!collection) {
    return <></>;
  }
  const { t } = useTranslation('browserStorage');
  const { GetRiskSettingsChanges } = useRiskSettingsType();
  const { riskSettings: current } = useRiskSettings();

  const changes = GetRiskSettingsChanges()
    .map((change) => ({
      name: change.name,
      current: change.value(current),
      collection: change.value(collection.settings),
    }))
    .filter((change) => change.collection !== change.current);

  if (changes.length < 1) {
    return (
      <CustomText textAlign="center" style="big">
        {t('NoChanges')}
      </CustomText>
    );
  }
  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell align="left">
              <CustomText style="big">{t('Parameter')}</CustomText>
            </TableCell>
            <TableCell align="center">
              <CustomText style="big">{t('CurrentValue')}</CustomText>
            </TableCell>
            <TableCell align="center">
              <CustomText style="big">
                {t('CollectionValue', { name: collection.name })}
              </CustomText>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {changes.map((change) => (
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell align="left" component="th" scope="row">
                <CustomText style="medium">{change.name}</CustomText>
              </TableCell>
              <TableCell align="center">
                <CustomText style="medium">{change.current}</CustomText>
              </TableCell>
              <TableCell align="center">
                <CustomText style="medium">{change.collection}</CustomText>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
