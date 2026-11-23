import { createContext, ReactNode, useContext, useState } from 'react';
import { UserSelectionContextData } from './UserSelectionContextData.ts';
import { BoatOption } from '../../types/results/BoatOption/BoatOption.tsx';

const UserSelectionGetContext = createContext<UserSelectionContextData>({});
const UserSelectionSetContext = createContext<
  (data: UserSelectionContextData) => void
>(() => {});

type Props = {
  readonly children: ReactNode;
};

function UserSelectionProvider({ children }: Props) {
  const [state, setState] = useState<UserSelectionContextData>({});

  return (
    <UserSelectionGetContext.Provider value={state}>
      <UserSelectionSetContext.Provider value={setState}>
        {children}
      </UserSelectionSetContext.Provider>
    </UserSelectionGetContext.Provider>
  );
}

function useUserSelection() {
  const state = useContext(UserSelectionGetContext);
  const setState = useContext(UserSelectionSetContext);

  function selectRiskPointIndex(selected?: number) {
    setState({
      ...state,
      selectedRiskPointIndex: selected,
    });
  }

  function selectDefaultShip(selected?: BoatOption) {
    // We assume selected boat is one of the boats, if there are some
    setState({
      ...state,
      selectedDefaultShip: selected,
    });
  }

  return {
    selectedRiskPointIndex: state.selectedRiskPointIndex,
    selectRiskPointIndex,
    selectedDefaultShip: state.selectedDefaultShip,
    selectDefaultShip,
  };
}

export { UserSelectionProvider, useUserSelection };
