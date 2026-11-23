import { GeoPoints } from '../../types/results/GeoJson.ts';
import { Risk } from '../../types/results/Risk/Risk.tsx';
import { TrafficLight as TrafficLight } from '../../types/frontend/TrafficLight.ts';

export type RiskContextData = {
  readonly riskGeometry?: GeoPoints<Risk>;
  readonly trafficLight: TrafficLight;
};
