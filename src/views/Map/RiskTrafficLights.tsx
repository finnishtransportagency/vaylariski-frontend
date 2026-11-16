import { CardContent, Slider, Grid } from '@mui/material';
import { useState } from 'react';

import { CSSColorCode } from '../../types/CSSColorCode.ts';
import { useNotification } from '../../contexts/NotificationContext.tsx';
import { useRisk } from '../../contexts/NewRiskContext.tsx';
import { CustomText } from '../../components/CustomText/CustomText.tsx';
import { useTranslation } from 'react-i18next';
import { CustomTooltip } from '../../components/CustomTooltip/CustomTooltip.tsx';
import { CustomSwitch } from '../../components/CustomSwitch/CustomSwitch.tsx';
import { CustomRangeSelect } from '../../components/CustomRangeSelect/CustomRangeSelect.tsx';
import { useTypes } from '../../types/useTypes.tsx';
import { RivResultProperty } from '../../types/RivResultProperty.ts';
import { CustomTextButton } from '../../components/CustomButton/CustomTextButton.tsx';

export default function RiskTrafficLights() {
  const { t } = useTranslation('riskTrafficLights');
  const { RivResultPropertyToString } = useTypes();
  const { RIVTrafficLight, setRIVTrafficLight } = useRisk();
  const { setNotificationStatus } = useNotification();

  const [tempRIVTrafficLight, setTempRIVTrafficLight] =
    useState(RIVTrafficLight);
  const [showOld, setShowOld] = useState<boolean>(false);

  const minDistance = 0;
  const maxSliderValue = 50;

  const handleChange = (
    event: any,
    newValue: number[],
    activeThumb: number
  ) => {
    if (!Array.isArray(newValue)) {
      return;
    }

    if (newValue[1] - newValue[0] < minDistance) {
      if (activeThumb === 0) {
        const clamped = Math.min(newValue[0], maxSliderValue - minDistance);
        setTempRIVTrafficLight({
          green: clamped + minDistance,
          yellow: clamped,
          red: maxSliderValue,
        });
      } else {
        const clamped = Math.max(newValue[1], minDistance);
        setTempRIVTrafficLight({
          green: clamped - minDistance,
          yellow: clamped,
          red: maxSliderValue,
        });
      }
    } else {
      setTempRIVTrafficLight({
        green: newValue[0],
        yellow: newValue[1],
        red: maxSliderValue,
      });
    }
  };

  return (
    <CardContent>
      <Grid container size={12}>
        <Grid size={10}>
          <CustomText label={t('Title')} style="big" verticalAlign="middle" />
        </Grid>
        <Grid size={2}>
          <CustomTooltip>{t('TitleTooltip')}</CustomTooltip>
        </Grid>
        <Grid size={12}>
          <CustomSwitch
            id="show-numbers"
            label={t('ShowNumbersToggle')}
            checked={showOld}
            onChange={setShowOld}
          />
        </Grid>
      </Grid>

      {showOld && (
        <>
          <Grid size={12}>
            <CustomRangeSelect
              unit={RivResultPropertyToString(RivResultProperty.RISK_INDEX_SUM)}
              upperLimit={tempRIVTrafficLight.green}
              value={tempRIVTrafficLight.green}
            />
          </Grid>
          <Grid size={12}>
            <CustomRangeSelect
              unit={RivResultPropertyToString(RivResultProperty.RISK_INDEX_SUM)}
              upperLimit={tempRIVTrafficLight.yellow}
              value={tempRIVTrafficLight.yellow}
            />
          </Grid>
        </>
      )}

      {!showOld && (
        <Grid size={12}>
          <Slider
            sx={{
              width: '100%',
              height: 10,
              '& .MuiSlider-rail': {
                background: `linear-gradient(90deg, ${
                  CSSColorCode.GREEN_100
                } ${(tempRIVTrafficLight.green / maxSliderValue) * 100}%, ${
                  CSSColorCode.RED_100
                } ${(tempRIVTrafficLight.green / maxSliderValue) * 100}%);`,
                opacity: 1,
              },
              '& .MuiSlider-track': {
                color: CSSColorCode.YELLOW_100,
              },
              '& .MuiSlider-thumb:nth-child(odd)': {
                color: CSSColorCode.YELLOW_100,
              },
              '& .MuiSlider-thumb:nth-child(even)': {
                color: CSSColorCode.RED_100,
              },
              '& .MuiSlider-mark': {
                color: CSSColorCode.BLACK_100,
              },
              '& .MuiSlider-markLabel': {
                color: CSSColorCode.BLACK_100,
              },
            }}
            valueLabelDisplay="auto"
            value={[tempRIVTrafficLight.green, tempRIVTrafficLight.yellow]}
            step={1}
            marks={Array.from(Array(Math.round(maxSliderValue / 10) + 1).keys())
              .map((e) => e * 10)
              .map((i) => ({
                label: i,
                value: i,
              }))}
            min={0}
            max={maxSliderValue}
            onChange={handleChange}
          />
        </Grid>
      )}
      <Grid size={12}>
        <CustomTextButton
          label={t('SubmitButton')}
          disabled={
            !(
              tempRIVTrafficLight.green < tempRIVTrafficLight.yellow &&
              tempRIVTrafficLight.yellow < tempRIVTrafficLight.red
            )
          }
          variant="contained"
          onClick={() => {
            setRIVTrafficLight(tempRIVTrafficLight);
            setNotificationStatus({
              severity: 'success',
              message: t('SubmitNotification'),
              visible: true,
            });
          }}
        />
      </Grid>
    </CardContent>
  );
}
