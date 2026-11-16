import { Popup } from 'react-leaflet';
import { RivResultProperties } from '../../types/RivResultProperties.ts';
import styles from './RiskPopup.module.css';
import { useTypes } from '../../types/useTypes.tsx';
import { useTranslation } from 'react-i18next';
import { RivResultProperty } from '../../types/RivResultProperty.ts';

type Props = {
  readonly result: RivResultProperties;
};

export default function RiskPopup({ result }: Props) {
  const { t } = useTranslation('customMap');
  const { type } = useTypes();
  return (
    <Popup>
      <pre>
        {t('Value', {
          name: type('RivResultProperty.point_index'),
          value: result[RivResultProperty.point_index],
        })}
        {t('Value', {
          name: type('RivResultProperty.GDO_GID'),
          value: result[RivResultProperty.GDO_GID],
        })}
        {t('Value', {
          name: type('RivResultProperty.VAYLAT'),
          value: result[RivResultProperty.VAYLAT],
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
          value: result[RivResultProperty.RISK_INDEX_SUM],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_1_channel'),
          value: result[RivResultProperty.RIV_1_channel],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_2_bend'),
          value: result[RivResultProperty.RIV_2_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_3_s_bend'),
          value: result[RivResultProperty.RIV_3_s_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_3_u_bend'),
          value: result[RivResultProperty.RIV_3_u_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_4_traffic_complexity'),
          value: result[RivResultProperty.RIV_4_traffic_complexity],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_5_reduced_visibility'),
          value: result[RivResultProperty.RIV_5_reduced_visibility],
        })}
        {t('Value', {
          name: type('RivResultProperty.RIV_6_light_pollution'),
          value: result[RivResultProperty.RIV_6_light_pollution],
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
          value: result[RivResultProperty.PF_1_channel],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_2_bend'),
          value: result[RivResultProperty.PF_2_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_3_s_bend'),
          value: result[RivResultProperty.PF_3_s_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_3_u_bend'),
          value: result[RivResultProperty.PF_3_u_bend],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_4_traffic_complexity'),
          value: result[RivResultProperty.PF_4_traffic_complexity],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_5_reduced_visibility'),
          value: result[RivResultProperty.PF_5_reduced_visibility],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_6_light_pollution_value'),
          value: result[RivResultProperty.PF_6_light_pollution_value],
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
          value: result[RivResultProperty.W_wave_height],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_atn'),
          value: result[RivResultProperty.W_atn],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_speed'),
          value: result[RivResultProperty.W_speed],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_manoeuvrability'),
          value: result[RivResultProperty.W_manoeuvrability],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_longitudinal_current'),
          value: result[RivResultProperty.W_longitudinal_current],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_bottom_surface'),
          value: result[RivResultProperty.W_bottom_surface],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_cross_current'),
          value: result[RivResultProperty.W_cross_current],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_bank_clearance'),
          value: result[RivResultProperty.W_bank_clearance],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_channel_depth'),
          value: result[RivResultProperty.W_channel_depth],
        })}
        {t('Value', {
          name: type('RivResultProperty.W_wind'),
          value: result[RivResultProperty.W_wind],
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
          value: result[RivResultProperty.W_channel],
        })}
        {t('Value', {
          name: type('RivResultProperty.channel_depth_value'),
          value: result[RivResultProperty.channel_depth_value],
        })}
        {t('Value', {
          name: type('RivResultProperty.bend_S_length'),
          value: result[RivResultProperty.bend_S_length],
        })}
        {t('Value', {
          name: type('RivResultProperty.bend_U_length'),
          value: result[RivResultProperty.bend_U_length],
        })}
        {t('Value', {
          name: type('RivResultProperty.bend_angle'),
          value: result[RivResultProperty.bend_angle],
        })}
        {t('Value', {
          name: type('RivResultProperty.bend_radius'),
          value: result[RivResultProperty.bend_radius],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_bend1'),
          value: result[RivResultProperty.PF_bend1],
        })}
        {t('Value', {
          name: type('RivResultProperty.PF_bend2'),
          value: result[RivResultProperty.PF_bend2],
        })}
        {t('Value', {
          name: type('RivResultProperty.BSI'),
          value: result[RivResultProperty.BSI],
        })}
      </pre>
    </Popup>
  );
}
