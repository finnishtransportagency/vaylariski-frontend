import { createContext, ReactNode, useContext, useState } from 'react';
import { RiskProperties } from '../../types/RiskProperties.ts';
import { RiskContextData } from './RiskContextData.ts';
import { TrafficLight } from '../../types/TrafficLight.ts';
import { GeoPoints } from '../../types/GeoJson.ts';

const RiskGetContext = createContext<RiskContextData>({
  trafficLight: { green: 10, yellow: 30, red: 80 },
});
const RiskSetContext = createContext<(data: RiskContextData) => void>(() => {});

type Props = {
  readonly children: ReactNode;
};

function RiskProvider({ children }: Props) {
  const [state, setState] = useState<RiskContextData>({
    trafficLight: { green: 10, yellow: 30, red: 80 },
  });

  return (
    <RiskGetContext.Provider value={state}>
      <RiskSetContext.Provider value={setState}>
        {children}
      </RiskSetContext.Provider>
    </RiskGetContext.Provider>
  );
}

function useRisk() {
  const state = useContext(RiskGetContext);
  const setState = useContext(RiskSetContext);

  function setRiskGeometry(riskGeometry?: GeoPoints<RiskProperties>) {
    setState({
      ...state,
      riskGeometry,
    });
  }

  function setTrafficLight(trafficLight: TrafficLight) {
    setState({
      ...state,
      trafficLight,
    });
  }

  const risks: RiskProperties[] =
    state.riskGeometry?.features.map((el) => el.properties) ?? [];

  return {
    risks,
    riskGeometry: state.riskGeometry,
    trafficLight: state.trafficLight,
    setRiskGeometry,
    setTrafficLight,
  };
}

export { RiskProvider, useRisk };
