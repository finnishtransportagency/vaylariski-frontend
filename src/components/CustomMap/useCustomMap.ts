import { LatLngLiteral } from 'leaflet';
import { RiskProperties } from '../../types/RiskProperties.ts';
import { useEffect, useState } from 'react';
import { useRisk } from '../../contexts/RiskContext/RiskContext.tsx';
import { GeoPoints } from '../../types/GeoJson.ts';

export default function useCustomMap() {
  const { riskGeometry } = useRisk();

  const AUREJARVI: LatLngLiteral = {
    lat: 62,
    lng: 23.5,
  };

  const DEFAULT_ZOOM: number = 9;

  const [center, setCenter] = useState<LatLngLiteral>(AUREJARVI);

  function findRiskLocation(
    riskGeometry?: GeoPoints<RiskProperties>,
    pointIndex?: number
  ): LatLngLiteral | undefined {
    if (!riskGeometry?.features || !pointIndex) return undefined;
    const foundFeature = riskGeometry.features.find(
      (feature) => feature.properties.point_index === pointIndex
    );
    if (!foundFeature) return undefined;
    const location = foundFeature.geometry.coordinates;
    return {
      lat: location[1],
      lng: location[0],
    };
  }

  useEffect(() => {
    // Changes center to new first location if possible
    if (!riskGeometry || riskGeometry.features.length < 1) {
      setCenter(AUREJARVI);
      return;
    }

    const firstBoatLocation = riskGeometry.features[0].geometry.coordinates;
    const newCenter: LatLngLiteral = {
      lat: firstBoatLocation[1],
      lng: firstBoatLocation[0],
    };
    if (center.lat === newCenter.lat && center.lng === newCenter.lng) {
      return;
    }
    setCenter(newCenter);
  }, [riskGeometry]);

  return {
    center,
    DEFAULT_ZOOM,
    findRiskLocation,
  };
}
