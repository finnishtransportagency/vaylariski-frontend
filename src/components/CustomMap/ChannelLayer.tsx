import { GeoJSON } from 'react-leaflet';
import { useEffect, useRef } from 'react';
import { GeoJSON as LGeoJson } from 'leaflet';
import { channelMarker } from './Markers/ChannelMarker.tsx';
import { GeoPolygons } from '../../types/GeoJson.ts';
import { WayareaProperties } from '../../types/WayareaProperties.ts';

type Props = {
  readonly channelGeometry?: GeoPolygons<WayareaProperties>;
};

export default function ChannelLayer({ channelGeometry }: Props) {
  const channelRef = useRef<LGeoJson>(null);

  // Resets channel data whenever it changes
  useEffect(() => {
    if (!channelRef.current) return;
    channelRef.current.clearLayers();
    if (!channelGeometry) return;
    channelRef.current.addData(channelGeometry);
    channelRef.current.bringToBack();
  }, [channelGeometry]);

  if (!channelGeometry) {
    return <></>;
  }

  return (
    <GeoJSON
      ref={channelRef}
      data={channelGeometry}
      pointToLayer={(_, latlng) => channelMarker(latlng)}
    />
  );
}
