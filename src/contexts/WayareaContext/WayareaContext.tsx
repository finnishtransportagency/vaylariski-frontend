import { WayareaOption } from '../../types/results/WayareaOption/WayareaOption.tsx';
import { createContext, ReactNode, useContext, useState } from 'react';

const WayareaGetContext = createContext<WayareaOption[]>([]);
const WayareaSetContext = createContext<(data: WayareaOption[]) => void>(
  () => {}
);

type Props = {
  readonly children: ReactNode;
};

function WayareaProvider({ children }: Props) {
  const [state, setState] = useState<WayareaOption[]>([]);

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

  function updateWayareaNames(wayareaNames: WayareaOption[]) {
    setState(wayareaNames);
  }

  return {
    wayareaNames: state,
    updateWayareaNames,
  };
}

export { WayareaProvider, useWayarea };
