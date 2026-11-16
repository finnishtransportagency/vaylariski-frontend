import { DefaultShip } from '../../types/DefaultShip.ts';
import { createContext, ReactNode, useContext, useState } from 'react';

const DefaultShipGetContext = createContext<DefaultShip[]>([]);
const DefaultShipSetContext = createContext<(data: DefaultShip[]) => void>(
  () => {}
);

type Props = {
  readonly children: ReactNode;
};

function DefaultShipProvider({ children }: Props) {
  const [state, setState] = useState<DefaultShip[]>([]);

  return (
    <DefaultShipGetContext.Provider value={state}>
      <DefaultShipSetContext value={setState}>{children}</DefaultShipSetContext>
    </DefaultShipGetContext.Provider>
  );
}

function useDefaultShip() {
  const state = useContext(DefaultShipGetContext);
  const setState = useContext(DefaultShipSetContext);

  function updateDefaultShips(defaultShips: DefaultShip[]) {
    setState(defaultShips);
  }

  return {
    defaultShips: state,
    updateDefaultShips,
  };
}

export { DefaultShipProvider, useDefaultShip };
