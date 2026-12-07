import {
  CircleMarker as LCircleMarker,
  circleMarker,
  LatLngLiteral,
} from 'leaflet';

export function channelMarker(location: LatLngLiteral): LCircleMarker {
  return circleMarker(location, {
    radius: 4,
    fillColor: '#83888a',
    color: '#83888a',
    weight: 1,
    opacity: 1,
    fillOpacity: 0.8,
  });
}
