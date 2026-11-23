import {
  FeatureCollection,
  Feature,
  Polygon as GPolygon,
  Point as GPoint,
} from 'geojson';

export type GeoPolygons<T> = FeatureCollection<GPolygon, T>;

export type GeoPoints<T> = FeatureCollection<GPoint, T>;

export type GeoPoint<T> = Feature<GPoint, T>;
