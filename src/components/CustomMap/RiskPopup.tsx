import { Popup } from 'react-leaflet';
import { RiskProperties } from '../../types/RiskProperties.ts';
import styles from './RiskPopup.module.css';
import { useTypes } from '../../types/useTypes.tsx';
import { useTranslation } from 'react-i18next';
import { RiskProperty } from '../../types/RiskProperty.ts';

type Props = {
  readonly result: RiskProperties;
};

export default function RiskPopup({ result }: Props) {
  const { t } = useTranslation('customMap');
  const { type } = useTypes();
  return (
    <Popup>
      <pre>
        {t('Value', {
          name: type('RivResultProperty.point_index'),
          value: result[RiskProperty.point_index],
        })}
        {t('Value', {
          name: type('RivResultProperty.GDO_GID'),
          value: result[RiskProperty.GDO_GID],
        })}
        {t('Value', {
          name: type('RivResultProperty.VAYLAT'),
          value: result[RiskProperty.VAYLAT],
        })}
        <div className={styles.headerContainer}>
          <hr className={styles.header} />
          <span className={styles.headerSpan}>
            <b>{t('RisksTitle')}</b>
          </span>
          <hr className={styles.header} />
        </div>
        {t('Value', {
          name: type('RivResultProperty.RISK_INDEX_SUM'),
          value: result[RiskProperty.RISK_INDEX_SUM],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_1_channel'),
          value: result[RiskProperty.RIV_1_channel],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_2_bend'),
          value: result[RiskProperty.RIV_2_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_3_s_bend'),
          value: result[RiskProperty.RIV_3_s_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_3_u_bend'),
          value: result[RiskProperty.RIV_3_u_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_4_traffic_complexity'),
          value: result[RiskProperty.RIV_4_traffic_complexity],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_5_reduced_visibility'),
          value: result[RiskProperty.RIV_5_reduced_visibility],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_6_light_pollution'),
          value: result[RiskProperty.RIV_6_light_pollution],
        })}
        <div className={styles.headerContainer}>
          <hr className={styles.header} />
          <span className={styles.headerSpan}>
            <b>{t('ProbabilityFactorsTitle')}</b>
          </span>
          <hr className={styles.header} />
        </div>
        {t('Value', {
          name: type('RivResultProperty.PF_1_channel'),
          value: result[RiskProperty.PF_1_channel],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_2_bend'),
          value: result[RiskProperty.PF_2_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_3_s_bend'),
          value: result[RiskProperty.PF_3_s_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_3_u_bend'),
          value: result[RiskProperty.PF_3_u_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_4_traffic_complexity'),
          value: result[RiskProperty.PF_4_traffic_complexity],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_5_reduced_visibility'),
          value: result[RiskProperty.PF_5_reduced_visibility],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_6_light_pollution_value'),
          value: result[RiskProperty.PF_6_light_pollution_value],
        })}
        <div className={styles.headerContainer}>
          <hr className={styles.header} />
          <span className={styles.headerSpan}>
            <b>{t('WeightsTitle')}</b>
          </span>
          <hr className={styles.header} />
        </div>
        {t('Value', {
          name: type('RivResultProperty.W_wave_height'),
          value: result[RiskProperty.W_wave_height],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_atn'),
          value: result[RiskProperty.W_atn],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_speed'),
          value: result[RiskProperty.W_speed],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_manoeuvrability'),
          value: result[RiskProperty.W_manoeuvrability],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_longitudinal_current'),
          value: result[RiskProperty.W_longitudinal_current],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_bottom_surface'),
          value: result[RiskProperty.W_bottom_surface],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_cross_current'),
          value: result[RiskProperty.W_cross_current],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_bank_clearance'),
          value: result[RiskProperty.W_bank_clearance],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_channel_depth'),
          value: result[RiskProperty.W_channel_depth],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_wind'),
          value: result[RiskProperty.W_wind],
        })}
        <div className={styles.headerContainer}>
          <hr className={styles.header} />
          <span className={styles.headerSpan}>
            <b>{t('ChannelTitle')}</b>
          </span>
          <hr className={styles.header} />
        </div>
        {t('Value', {
          name: type('RivResultProperty.W_channel'),
          value: result[RiskProperty.W_channel],
        })}
        {t('Value', {
          name: type('RivResultProperty.channel_depth_value'),
          value: result[RiskProperty.channel_depth_value],
        })}
        {t('Value', {
          name: type('RivResultProperty.bend_S_length'),
          value: result[RiskProperty.bend_S_length],
        })}
        {t('Value', {
          name: type('RivResultProperty.bend_U_length'),
          value: result[RiskProperty.bend_U_length],
        })}
        {t('Value', {
          name: type('RivResultProperty.bend_angle'),
          value: result[RiskProperty.bend_angle],
        })}
        {t('Value', {
          name: type('RivResultProperty.bend_radius'),
          value: result[RiskProperty.bend_radius],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_bend1'),
          value: result[RiskProperty.PF_bend1],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_bend2'),
          value: result[RiskProperty.PF_bend2],
        })}
        {t('Value', {
          name: type('RivResultProperty.BSI'),
          value: result[RiskProperty.BSI],
        })}
      </pre>
    </Popup>
  );
}
