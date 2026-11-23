import { Risk, RiskField } from '../../../../types/results/Risk/Risk.tsx';
import styles from './TableTab.module.css';
import { useRisk } from '../../../../contexts/RiskContext/RiskContext.tsx';
import { useUserSelection } from '../../../../contexts/UserSelectionContext/UserSelectionContext.tsx';
import CustomFilteredTable from '../../../../components/CustomFilteredTable/CustomFilteredTable.tsx';
import { ResultTableColumns } from '../../../../constants/ResultsTableColumns.ts';
import { useRisk as useRiskType } from '../../../../types/results/Risk/useRisk.tsx';

export default function TableTab() {
  const { selectedRiskPointIndex, selectRiskPointIndex } = useUserSelection();
  const { risks } = useRisk();
  const { GetRiskLabel, GetRiskValue, GetRiskCSVLabel } = useRiskType();

  return (
    <CustomFilteredTable<Risk, RiskField>
      className={styles.resultArea}
      rows={risks.map((el) => ({
        ...el,
        id: el.point_index,
      }))}
      columns={ResultTableColumns}
      onClick={(row) => selectRiskPointIndex(row.point_index)}
      selectedRowId={selectedRiskPointIndex}
      getValue={GetRiskValue}
      getLabel={GetRiskLabel}
      getCSVLabel={GetRiskCSVLabel}
    />
  );
}
