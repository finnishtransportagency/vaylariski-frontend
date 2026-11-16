import { useTranslation } from 'react-i18next';
import styles from './TooltipRender.module.css';

export type Props = {
  readonly active: boolean;
  readonly payload: {
    value: string;
    payload: { GDO_GID: string; point_index: number };
  }[];
};

export default function TooltipRender({ active, payload }: Props) {
  const { t } = useTranslation('tooltipRender');

  if (active && payload && payload.length) {
    // This is built to match how the structure and styling works for a
    // recharts default tooltip
    return (
      <div className={styles.tooltipStyle}>
        <p className={styles.tooltipLabel}>
          {t('Risk', { value: payload[0].value })}
        </p>
        <ul className={styles.tooltipList}>
          <li className={styles.tooltipItem}>
            <span className="recharts-tooltip-item-name">
              {t('NavigationLine', { value: payload[0].payload.GDO_GID })}
            </span>
            <span className="recharts-tooltip-item-unit" />
          </li>
          <li className={styles.tooltipItem}>
            <span className="recharts-tooltip-item-name">
              {t('Point', { value: payload[0].payload.point_index })}
            </span>
            <span className="recharts-tooltip-item-unit" />
          </li>
        </ul>
      </div>
    );
  }
  return <></>;
}
