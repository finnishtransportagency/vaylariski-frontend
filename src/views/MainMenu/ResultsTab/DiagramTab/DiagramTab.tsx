import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceArea,
  ResponsiveContainer,
} from 'recharts';

import TooltipRender from './TooltipRender.tsx';
import useDiagramTab from './useDiagramTab.ts';
import styles from './DiagramTab.module.css';

export default function DiagramTab() {
  const { diagramRef, results, maxDataValue, RIVTrafficLight, handleOnClick } =
    useDiagramTab();

  // TODO: Use recharts with typescript support!
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div
          role="TabPanelComponent"
          id={`simple-tabpanel-1`}
          aria-labelledby={`simple-tab-1`}
          className={styles.tab}
        >
          <ResponsiveContainer width="100%" height="95%">
            <LineChart
              data={results}
              height={400}
              margin={{
                bottom: 40,
              }}
              onClick={handleOnClick}
              ref={diagramRef}
            >
              <Line type="monotone" dataKey="RISK_INDEX_SUM" stroke="#8884d8" />
              <CartesianGrid stroke="#ccc" strokeDasharray="3 3" />
              <XAxis dataKey="GDO_GID" angle={-45} textAnchor={'end'} />
              <YAxis domain={[0, maxDataValue]} />
              <Tooltip
                trigger="click"
                content={<TooltipRender active={false} payload={[]} />}
              />
              <ReferenceArea
                y1={0}
                y2={Math.min(maxDataValue, RIVTrafficLight.green)}
                stroke="Green"
                fill="green"
                fillOpacity={0.1}
              />
              <ReferenceArea
                y1={RIVTrafficLight.green}
                y2={Math.min(maxDataValue, RIVTrafficLight.yellow)}
                stroke="yellow"
                fill="yellow"
                fillOpacity={0.1}
              />
              <ReferenceArea
                y1={RIVTrafficLight.yellow}
                y2={RIVTrafficLight.red}
                stroke="red"
                fill="red"
                fillOpacity={0.1}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
