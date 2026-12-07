import { ReactElement, useState } from 'react';
import {
  CustomTable,
  GetFunction,
  RowData,
} from '../CustomTable/CustomTable.tsx';
import { Grid } from '@mui/material';
import styles from './CustomFilteredTable.module.css';
import { CustomCsvButton } from '../CustomButton/CustomCsvButton.tsx';
import CustomColumnSelectionModal from './CustomColumnSelectionModal.tsx';
import CustomRowFilterModal, { NumberFilter } from './CustomRowFilterModal.tsx';
import { useTranslation } from 'react-i18next';

export type FilteredColumnData<V> = {
  readonly key: V;
  readonly isDefault: boolean;
  readonly isFiltered: boolean;
};

export type ShownColumn<V> = {
  readonly key: V;
  readonly show: boolean;
};

export type ShownRow<T> = RowData<T> & {
  readonly show: boolean;
};

type Props<T, V> = {
  readonly className: string;
  readonly columns: FilteredColumnData<V>[];
  readonly rows: RowData<T>[];
  readonly onClick: (row: RowData<T>) => void;
  readonly selectedRowId?: number;
  readonly getValue: GetFunction<T, V>;
  readonly getLabel: (columnKey: V) => ReactElement;
  readonly getCSVLabel: (columnKey: V) => string;
};

export default function CustomFilteredTable<T, V extends string>({
  className,
  columns,
  rows,
  onClick,
  selectedRowId,
  getValue,
  getLabel,
  getCSVLabel,
}: Props<T, V>) {
  const { t } = useTranslation('customFilteredTable');
  const [showColumns, setShowColumns] = useState<ShownColumn<V>[]>(
    columns.map((col) => ({ ...col, show: col.isDefault }))
  );
  const [showRows, setShowRows] = useState<ShownRow<T>[]>(
    rows.map((row) => ({ ...row, show: true }))
  );

  const filters: NumberFilter<V>[] = columns
    .filter((col) => col.isFiltered)
    .map((col) => ({ name: getLabel(col.key), key: col.key }));

  return (
    <Grid container size={12} className={className}>
      <Grid container size={12} className={styles.headerElement}>
        <Grid size={4}>
          {/* Note: Downloads only the data visible on the table */}
          <CustomCsvButton<T, V>
            fileName={t('FileName')}
            columns={showColumns
              .filter((col) => col.show)
              .map((col) => col.key)}
            rows={showRows.filter((row) => row.show)}
            getValue={getValue}
            getLabel={getCSVLabel}
          />
        </Grid>
        <Grid size={4}>
          <CustomColumnSelectionModal
            label={t('SelectColumns')}
            columns={showColumns}
            toggleColumn={(key, show) => {
              setShowColumns(
                showColumns.map((col) => {
                  if (col.key === key) return { ...col, show };
                  return col;
                })
              );
            }}
            getLabel={getLabel}
          />
        </Grid>
        <Grid size={4}>
          <CustomRowFilterModal<T, V>
            label={t('FilterRows')}
            filters={filters}
            rows={showRows}
            setRows={setShowRows}
            getValue={getValue}
          />
        </Grid>
      </Grid>
      <Grid size={12} className={styles.tableElement}>
        <CustomTable<T, V>
          className={styles.customTable}
          rows={showRows.filter((row) => row.show)}
          columns={showColumns.filter((col) => col.show).map((col) => col.key)}
          onClick={onClick}
          selectedRowId={selectedRowId}
          getValue={getValue}
          getLabel={getLabel}
        />
      </Grid>
    </Grid>
  );
}
