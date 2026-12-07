import { Popup } from 'react-leaflet';
import { Trans, useTranslation } from 'react-i18next';

import styles from './RiskPopup.module.css';
import { Risk, RiskField } from '../../types/results/Risk/Risk.ts';
import { useRisk } from '../../types/results/Risk/useRisk.tsx';
import { ReactElement } from 'react';

type Props = {
  readonly result: Risk;
};

export default function RiskPopup({ result }: Props) {
  const { t } = useTranslation('customMap');
  const { GetRiskLabel, GetRiskValue } = useRisk();

  function Value(field: RiskField, value: Risk): ReactElement {
    return (
      <>
        {GetRiskLabel(field)}
        <Trans
          ns="customMap"
          i18nKey="Value"
          values={{
            value: GetRiskValue(field, value),
          }}
        ></Trans>
      </>
    );
  }

  return (
    <Popup>
      <pre>
        {Value(RiskField.point_index, result)}
        {Value(RiskField.GDO_GID, result)}
        {Value(RiskField.VAYLAT, result)}
        <div className={styles.headerContainer}>
          <hr className={styles.header} />
          <span className={styles.headerSpan}>
            <b>{t('RisksTitle')}</b>
          </span>
          <hr className={styles.header} />
        </div>
        {Value(RiskField.RISK_INDEX_SUM, result)}
        {Value(RiskField.RIV_1_channel, result)}
        {Value(RiskField.RIV_2_bend, result)}
        {Value(RiskField.RIV_3_s_bend, result)}
        {Value(RiskField.RIV_3_u_bend, result)}
        {Value(RiskField.RIV_4_traffic_complexity, result)}
        {Value(RiskField.RIV_5_reduced_visibility, result)}
        {Value(RiskField.RIV_6_light_pollution, result)}
        <div className={styles.headerContainer}>
          <hr className={styles.header} />
          <span className={styles.headerSpan}>
            <b>{t('ProbabilityFactorsTitle')}</b>
          </span>
          <hr className={styles.header} />
        </div>
        {Value(RiskField.PF_1_channel, result)}
        {Value(RiskField.PF_2_bend, result)}
        {Value(RiskField.PF_3_s_bend, result)}
        {Value(RiskField.PF_3_u_bend, result)}
        {Value(RiskField.PF_4_traffic_complexity, result)}
        {Value(RiskField.PF_5_reduced_visibility, result)}
        {Value(RiskField.PF_6_light_pollution_value, result)}
        <div className={styles.headerContainer}>
          <hr className={styles.header} />
          <span className={styles.headerSpan}>
            <b>{t('WeightsTitle')}</b>
          </span>
          <hr className={styles.header} />
        </div>
        {Value(RiskField.W_wave_height, result)}
        {Value(RiskField.W_atn, result)}
        {Value(RiskField.W_speed, result)}
        {Value(RiskField.W_manoeuvrability, result)}
        {Value(RiskField.W_longitudinal_current, result)}
        {Value(RiskField.W_bottom_surface, result)}
        {Value(RiskField.W_cross_current, result)}
        {Value(RiskField.W_bank_clearance, result)}
        {Value(RiskField.W_channel_depth, result)}
        {Value(RiskField.W_wind, result)}
        <div className={styles.headerContainer}>
          <hr className={styles.header} />
          <span className={styles.headerSpan}>
            <b>{t('ChannelTitle')}</b>
          </span>
          <hr className={styles.header} />
        </div>
        {Value(RiskField.W_channel, result)}
        {Value(RiskField.channel_depth_value, result)}
        {Value(RiskField.bend_S_length, result)}
        {Value(RiskField.bend_U_length, result)}
        {Value(RiskField.bend_angle, result)}
        {Value(RiskField.bend_radius, result)}
        {Value(RiskField.PF_bend1, result)}
        {Value(RiskField.PF_bend2, result)}
        {Value(RiskField.BSI, result)}
      </pre>
    </Popup>
  );
}
