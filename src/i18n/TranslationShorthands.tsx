import React from 'react';
import { CustomVariable } from '../components/CustomVariable/CustomVariable.tsx';

export type TranslationComponent = {
  readonly [tagName: string]: React.ReactElement;
};

export const TRANSLATION_SHORTHANDS: TranslationComponent = {
  PFbend: <CustomVariable variable="PF" subscript="bend" />,
  PFbend1: <CustomVariable variable="PF" subscript="bend1" />,
  PFbend2: <CustomVariable variable="PF" subscript="bend2" />,
  Rb: <CustomVariable variable="R" subscript="b" />,
  Ctr: <CustomVariable variable="C" subscript="tr" />,
  CM: <CustomVariable variable="C" subscript="M" />,
  L: <CustomVariable variable="L" />,
  BSI: <CustomVariable variable="BSI" />,
  SV: <CustomVariable variable="S" subscript="V" />, // Channel depth
  SL: <CustomVariable variable="S" subscript="L" />, // Boat draft
  angle: (<>α</>) as React.ReactElement,
};
