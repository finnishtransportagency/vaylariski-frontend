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
import { useTranslation } from 'react-i18next';
import { useRiskSettings as useRiskSettingsType } from '../../types/settings/RiskSettings/useRiskSettings.tsx';

export default function StorageList() {
  const { t } = useTranslation('browserStorage');
  const { GetRiskSettingsChanges } = useRiskSettingsType();
  const { riskSettings: current } = useRiskSettings();
  if (!current) {
    return <></>;
  }

  const values = GetRiskSettingsChanges().map((change) => ({
    name: change.name,
    current: change.value(current),
  }));

  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell align="left">
              <CustomText style="big">{t('Parameter')}</CustomText>
            </TableCell>
            <TableCell align="center">
              <CustomText style="big">{t('CurrentValue')} </CustomText>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {values.map((value) => (
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell align="left" component="th" scope="row">
                <CustomText style="medium">{value.name}</CustomText>
              </TableCell>
              <TableCell align="center">
                <CustomText style="medium">{value.current}</CustomText>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
