import {
  ResultTableColumns,
  RivResultProperty,
} from '../../../../types/RivResultProperty.ts';
import { RivResultProperties } from '../../../../types/RivResultProperties.ts';
import styles from './TableTab.module.css';
import { useRisk } from '../../../../contexts/NewRiskContext.tsx';
import { useUserSelection } from '../../../../contexts/NewUserSelectionContext.tsx';
import CustomFilteredTable from '../../../../components/CustomFilteredTable/CustomFilteredTable.tsx';
import { useTypes } from '../../../../types/useTypes.tsx';

export default function TableTab() {
  const { selectedRiskPointIndex, selectRiskPointIndex } = useUserSelection();
  const { results } = useRisk();
  const { RivResultPropertyToString, RivResultPropertyToValue } = useTypes();

  return (
    <CustomFilteredTable<RivResultProperties, RivResultProperty>
      className={styles.resultArea}
      rows={results.map((el) => ({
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
