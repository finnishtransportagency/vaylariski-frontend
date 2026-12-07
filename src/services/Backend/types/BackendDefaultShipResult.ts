// Must match JSON received from backend
export type BackendDefaultShipResult = {
  readonly VAY_NIMISU: string;
  readonly JNRO: number;
  readonly PITUUS: number;
  readonly LEVEYS: number;
  readonly SYVAYS: number;
  readonly KOKO?: number;
  readonly SELITE?: string;
  readonly RUNKO_TKERROIN?: string;
};
