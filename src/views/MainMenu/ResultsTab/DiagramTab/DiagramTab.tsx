import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceArea,
  TooltipContentProps,
} from 'recharts';

import TooltipRender from './TooltipRender.tsx';
import { useUserSelection } from '../../../../contexts/UserSelectionContext/UserSelectionContext.tsx';
import { useRef } from 'react';
import { useRisk } from '../../../../contexts/RiskContext/RiskContext.tsx';
import { useRisk as useRiskType } from '../../../../types/results/Risk/useRisk.tsx';
import { RiskField } from '../../../../types/results/Risk/Risk.ts';

export default function DiagramTab() {
  const { risks, trafficLight } = useRisk();
  const { GetRiskLabel } = useRiskType();
  const { selectedRiskPointIndex, selectRiskPointIndex } = useUserSelection();

  if (!risks?.length) return <></>;

  const diagramRef = useRef<SVGSVGElement>(null);

  function renderTooltip({ active, payload }: TooltipContentProps) {
    return <TooltipRender active={active} payload={payload} />;
  }

  const xTicks = Array.from(
    { length: risks.length / 10 + 1 },
    (_, index) => index * 10
  );
  const yTicks = Array.from(
    { length: trafficLight.red / 5 + 1 },
    (_, index) => index * 5
  );

  return (
    <LineChart
      responsive
      key={selectedRiskPointIndex}
      data={risks}
      height={'95%'}
      width={'95%'}
      ref={diagramRef}
      onClick={(data) => {
        if (!data?.activeIndex) return;
        selectRiskPointIndex(Number(data.activeIndex));
      }}
    >
      <Line
        isAnimationActive={false}
        type="monotone"
        dataKey={RiskField.RISK_INDEX_SUM}
        stroke="#8884d8"
      />
      <CartesianGrid stroke="#ccc" strokeDasharray="3 3" />
      <XAxis
        label={GetRiskLabel(RiskField.point_index)}
        dataKey={RiskField.point_index}
        angle={-45}
        textAnchor={'end'}
        niceTicks="none"
        ticks={xTicks}
        interval={'preserveStartEnd'}
      />
      <YAxis
        domain={[0, trafficLight.red]}
        label={GetRiskLabel(RiskField.RISK_INDEX_SUM)}
        niceTicks="none"
        ticks={yTicks}
        interval={'preserveStartEnd'}
      />
      <Tooltip
        isAnimationActive={false}
        defaultIndex={`${selectedRiskPointIndex}`}
        trigger="click"
        content={renderTooltip}
        active={true}
      />
      <ReferenceArea
        y1={0}
        y2={trafficLight.green}
        stroke="Green"
        fill="green"
        fillOpacity={0.1}
      />
      <ReferenceArea
        y1={trafficLight.green}
        y2={trafficLight.yellow}
        stroke="yellow"
        fill="yellow"
        fillOpacity={0.1}
      />
      <ReferenceArea
        y1={trafficLight.yellow}
        y2={trafficLight.red}
        stroke="red"
        fill="red"
        fillOpacity={0.1}
      />
    </LineChart>
  );
}
