import {
  ResultTableColumns,
  RiskProperty,
} from '../../../../types/RiskProperty.ts';
import { RiskProperties } from '../../../../types/RiskProperties.ts';
import styles from './TableTab.module.css';
import { useRisk } from '../../../../contexts/RiskContext/RiskContext.tsx';
import { useUserSelection } from '../../../../contexts/UserSelectionContext/UserSelectionContext.tsx';
import CustomFilteredTable from '../../../../components/CustomFilteredTable/CustomFilteredTable.tsx';
import { useTypes } from '../../../../types/useTypes.tsx';

export default function TableTab() {
  const { selectedRiskPointIndex, selectRiskPointIndex } = useUserSelection();
  const { risks } = useRisk();
  const { RivResultPropertyToString, RivResultPropertyToValue } = useTypes();

  return (
    <CustomFilteredTable<RiskProperties, RiskProperty>
      className={styles.resultArea}
      rows={risks.map((el) => ({
        ...el,
        id: el.point_index,
      }))}
      columns={ResultTableColumns}
      onClick={(row) => selectRiskPointIndex(row.point_index)}
      selectedRowId={selectedRiskPointIndex}
      getValue={RivResultPropertyToValue}
      getLabel={RivResultPropertyToString}
    />
  );
}
