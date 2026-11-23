import { FeatureGroup } from 'react-leaflet';
import RiskMarker from './Markers/RiskMarker.tsx';
import { TrafficLight } from '../../types/frontend/TrafficLight.ts';
import { GeoPoints } from '../../types/results/GeoJson.ts';
import { Risk } from '../../types/results/Risk/Risk.tsx';

type Props = {
  readonly riskGeometry?: GeoPoints<Risk>;
  readonly trafficLights: TrafficLight;
  readonly selectedPointIndex?: number;
  readonly selectPointIndex: (pointIndex: number) => void;
};

export default function RiskLayer({
  riskGeometry,
  trafficLights,
  selectedPointIndex,
  selectPointIndex,
}: Props) {
  if (!riskGeometry) {
    return <></>;
  }
  return (
    <FeatureGroup>
      {riskGeometry.features.map((feature) => (
        <RiskMarker
          riskPoint={feature}
          trafficLights={trafficLights}
          selectedPointIndex={selectedPointIndex}
          selectPointIndex={selectPointIndex}
        />
      ))}
    </FeatureGroup>
  );
}
