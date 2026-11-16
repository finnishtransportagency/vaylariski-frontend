import { GeoPoints } from '../../types/GeoJson.ts';
import { RiskProperties } from '../../types/RiskProperties.ts';
import { TrafficLight as TrafficLight } from '../../types/TrafficLight.ts';

export type RiskContextData = {
  readonly riskGeometry?: GeoPoints<RiskProperties>;
  readonly trafficLight: TrafficLight;
};
