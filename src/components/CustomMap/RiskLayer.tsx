import { FeatureGroup } from 'react-leaflet';
import RiskMarker from './Markers/RiskMarker.tsx';
import { TrafficLight } from '../../types/TrafficLight.ts';
import { GeoPoints } from '../../types/GeoJson.ts';
import { RiskProperties } from '../../types/RiskProperties.ts';

type Props = {
  readonly riskGeometry?: GeoPoints<RiskProperties>;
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
