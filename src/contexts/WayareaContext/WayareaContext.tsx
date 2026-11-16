import { Wayarea } from '../../types/Wayarea.ts';
import { createContext, ReactNode, useContext, useState } from 'react';

const WayareaGetContext = createContext<Wayarea[]>([]);
const WayareaSetContext = createContext<(data: Wayarea[]) => void>(() => {});

type Props = {
  readonly children: ReactNode;
};

function WayareaProvider({ children }: Props) {
  const [state, setState] = useState<Wayarea[]>([]);

  return (
    <WayareaGetContext.Provider value={state}>
      <WayareaSetContext.Provider value={setState}>
        {children}
      </WayareaSetContext.Provider>
    </WayareaGetContext.Provider>
  );
}

function useWayarea() {
  const state = useContext(WayareaGetContext);
  const setState = useContext(WayareaSetContext);

  function updateWayareaNames(wayareaNames: Wayarea[]) {
    setState(wayareaNames);
  }

  return {
    wayareaNames: state,
    updateWayareaNames,
  };
}

export { WayareaProvider, useWayarea };
