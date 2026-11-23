import { createContext, ReactNode, useContext, useState } from 'react';
import { GeoPolygons } from '../../types/results/GeoJson.ts';
import { Channel } from '../../types/results/Channel/Channel.tsx';

const ChannelGetContext = createContext<GeoPolygons<Channel> | undefined>(
  undefined
);
const ChannelSetContext = createContext<(data?: GeoPolygons<Channel>) => void>(
  () => {}
);

type Props = {
  readonly children: ReactNode;
};

function ChannelProvider({ children }: Props) {
  const [state, setState] = useState<GeoPolygons<Channel>>();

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
