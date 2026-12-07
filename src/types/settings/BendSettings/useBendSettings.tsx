import { Trans } from 'react-i18next';

import { BendSettingsField } from './BendSettings.ts';
import { Change } from '../../../services/BrowserStorage/Change.ts';
import { useBendLimits } from '../BendLimits/useBendLimits.tsx';
import { useBendMultipliers } from '../BendMultipliers/useBendMultipliers.tsx';

export function useBendSettings() {
  const { GetBendLimitsChanges } = useBendLimits();
  const { GetBendMultipliersChanges } = useBendMultipliers();

  function GetBendSettingsLabel(columnKey: BendSettingsField) {
    return <Trans ns="types" i18nKey={`BendSettings.${columnKey}`} />;
  }

  function GetBendSettingsChanges(): Change[] {
    return [
      ...GetBendMultipliersChanges(
        (suffix) => (
          <Trans
            ns="types"
            i18nKey="BendSettings.bend_angle"
            values={{ suffix }}
          />
        ),
        (s) => s.bend.bend_angle
      ),
      ...GetBendLimitsChanges(
        (suffix) => (
          <Trans
            ns="types"
            i18nKey="BendSettings.bend_angle_limits"
            values={{ suffix }}
          />
        ),
        (s) => s.bend.bend_angle_limits
      ),
      ...GetBendMultipliersChanges(
        (suffix) => (
          <Trans
            ns="types"
            i18nKey="BendSettings.bend_radius"
            values={{ suffix }}
          />
        ),
        (s) => s.bend.bend_radius
      ),
      ...GetBendLimitsChanges(
        (suffix) => (
          <Trans
            ns="types"
            i18nKey="BendSettings.bend_radius_limits"
            values={{ suffix }}
          />
        ),
        (s) => s.bend.bend_radius_limits
      ),
      ...GetBendMultipliersChanges(
        (suffix) => (
          <Trans ns="types" i18nKey="BendSettings.S_bend" values={{ suffix }} />
        ),
        (s) => s.bend.S_bend
      ),
      ...GetBendMultipliersChanges(
        (suffix) => (
          <Trans ns="types" i18nKey="BendSettings.U_bend" values={{ suffix }} />
        ),
        (s) => s.bend.U_bend
      ),
    ];
  }

  return { GetBendSettingsLabel, GetBendSettingsChanges };
}
