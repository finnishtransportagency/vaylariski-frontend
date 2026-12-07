import { createContext, ReactNode, useContext, useState } from 'react';
import { BrowserStorageContextData } from './BrowserStorageContextData.ts';
import BrowserStorageRefresh from './BrowserStorageRefresh.tsx';

const BrowserStorageGetContext = createContext<BrowserStorageContextData[]>([]);
const BrowserStorageSetContext = createContext<
  (contents: BrowserStorageContextData[]) => void
>(() => {});

type Props = {
  readonly children: ReactNode;
};

function BrowserStorageProvider({ children }: Props) {
  const [state, setState] = useState<BrowserStorageContextData[]>([]);

  return (
    <BrowserStorageGetContext.Provider value={state}>
      <BrowserStorageSetContext value={setState}>
        <BrowserStorageRefresh>{children}</BrowserStorageRefresh>
      </BrowserStorageSetContext>
    </BrowserStorageGetContext.Provider>
  );
}

function useBrowserStorageContext() {
  const state = useContext(BrowserStorageGetContext);
  const setState = useContext(BrowserStorageSetContext);

  return {
    contents: state,
    setContents: setState,
  };
}

export { BrowserStorageProvider, useBrowserStorageContext };
