export type BoatOption = {
  readonly [BoatOptionField.VAY_NIMISU]: string;
  readonly [BoatOptionField.JNRO]: number;
  readonly [BoatOptionField.PITUUS]: number;
  readonly [BoatOptionField.LEVEYS]: number;
  readonly [BoatOptionField.SYVAYS]: number;
  readonly [BoatOptionField.KOKO]?: number;
  readonly [BoatOptionField.SELITE]?: string;
  readonly [BoatOptionField.RUNKO_TKERROIN]?: string;
};

export enum BoatOptionField {
  VAY_NIMISU = 'VAY_NIMISU',
  JNRO = 'JNRO',
  PITUUS = 'PITUUS',
  LEVEYS = 'LEVEYS',
  SYVAYS = 'SYVAYS',
  KOKO = 'KOKO',
  SELITE = 'SELITE',
  RUNKO_TKERROIN = 'RUNKO_TKERROIN',
}
