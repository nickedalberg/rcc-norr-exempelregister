export const DIAGNOSGRUND_ALTERNATIV = [
  "PAD",
  "Cytologi",
  "Röntgen",
  "Klinisk undersökning",
] as const;

export type Diagnosgrund = (typeof DIAGNOSGRUND_ALTERNATIV)[number] | "";

export const BEHANDLING_ALTERNATIV = [
  { värde: "kirurgi", namn: "Kirurgi" },
  { värde: "strålbehandling", namn: "Strålbehandling" },
  { värde: "cytostatikabehandling", namn: "Cytostatikabehandling" },
] as const;

export type Behandlingstyp =
  | (typeof BEHANDLING_ALTERNATIV)[number]["värde"]
  | "";

export type BehandlingRad = {
  id: string;
  datum: string;
  behandling: Behandlingstyp;
  operationskoder: string[];
};

export type BehandlingsFält = "datum" | "behandling";

export const ECOG_ALTERNATIV = [0, 1, 2, 3, 4, 5] as const;

export type Ecog = (typeof ECOG_ALTERNATIV)[number];

export type UppföljningRad = {
  id: string;
  datum: string;
  ecog: Ecog | null;
};
export type UppföljningsFält = "datum" | "ecog";

export type Formulär = {
  diagnosgrund: Diagnosgrund;
  diagnosdatum: string;
  uppföljningar: UppföljningRad[];
  behandlingar: BehandlingRad[];
};

export type RegistreringsFormulärProps = {
  startData: Formulär | null;
  onSpara: (data: Formulär) => void;
};

declare global {
  interface Window {
    inca?: Formulär;
  }
}

export type Flik = "Formulär" | "Canceranmälan";
