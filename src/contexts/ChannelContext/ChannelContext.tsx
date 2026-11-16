import { createContext, ReactNode, useContext, useState } from 'react';
import { GeoPolygons } from '../../types/GeoJson.ts';
import { WayareaProperties } from '../../types/WayareaProperties.ts';

const ChannelGetContext = createContext<
  GeoPolygons<WayareaProperties> | undefined
>(undefined);
const ChannelSetContext = createContext<
  (data?: GeoPolygons<WayareaProperties>) => void
>(() => {});

type Props = {
  readonly children: ReactNode;
};

function ChannelProvider({ children }: Props) {
  const [state, setState] = useState<GeoPolygons<WayareaProperties>>();

  return (
    <ChannelGetContext.Provider value={state}>
      <ChannelSetContext.Provider value={setState}>
        {children}
      </ChannelSetContext.Provider>
    </ChannelGetContext.Provider>
  );
}

function useChannel() {
  const state = useContext(ChannelGetContext);
  const setState = useContext(ChannelSetContext);

  return {
    channelGeometry: state,
    setChannelGeometry: setState,
  };
}

export { ChannelProvider, useChannel };
