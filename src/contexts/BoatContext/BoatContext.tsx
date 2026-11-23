import { createContext, ReactNode, useContext, useState } from 'react';
import { BoatOption } from '../../types/results/BoatOption/BoatOption.tsx';

const DefaultShipGetContext = createContext<BoatOption[]>([]);
const DefaultShipSetContext = createContext<(data: BoatOption[]) => void>(
  () => {}
);

type Props = {
  readonly children: ReactNode;
};

function DefaultShipProvider({ children }: Props) {
  const [state, setState] = useState<BoatOption[]>([]);

  return (
    <DefaultShipGetContext.Provider value={state}>
      <DefaultShipSetContext value={setState}>{children}</DefaultShipSetContext>
    </DefaultShipGetContext.Provider>
  );
}

function useDefaultShip() {
  const state = useContext(DefaultShipGetContext);
  const setState = useContext(DefaultShipSetContext);

  function updateDefaultShips(defaultShips: BoatOption[]) {
    setState(defaultShips);
  }

  return {
    defaultShips: state,
    updateDefaultShips,
  };
}

export { DefaultShipProvider, useDefaultShip };
