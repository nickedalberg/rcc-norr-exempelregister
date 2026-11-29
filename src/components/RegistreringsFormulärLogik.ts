import type {
  BehandlingRad,
  BehandlingsFält,
  Behandlingstyp,
  Ecog,
  Formulär,
  UppföljningRad,
  UppföljningsFält,
} from "../types";

export const uppdateraUppföljning = (
  tidigare: UppföljningRad[],
  radId: string,
  fält: UppföljningsFält,
  värde: string | Ecog,
): UppföljningRad[] => {
  return tidigare.map((rad) => {
    if (rad.id !== radId) return rad;

    return {
      ...rad,
      [fält]: värde,
    };
  });
};

export const uppdateraBehandling = (
  tidigare: BehandlingRad[],
  radId: string,
  fält: BehandlingsFält,
  värde: string | Behandlingstyp,
): BehandlingRad[] => {
  return tidigare.map((rad) => {
    if (rad.id !== radId) return rad;

    if (fält === "behandling") {
      const nyBehandling = värde as Behandlingstyp;
      return {
        ...rad,
        [fält]: nyBehandling,
        operationskoder:
          nyBehandling !== "kirurgi" ? [""] : rad.operationskoder,
      };
    }

    return {
      ...rad,
      [fält]: värde,
    };
  });
};

export const uppdateraOperationskod = (
  tidigare: BehandlingRad[],
  radId: string,
  kodIndex: number,
  värde: string,
): BehandlingRad[] => {
  return tidigare.map((rad) => {
    if (rad.id !== radId) return rad;

    const uppdateradeKoder = rad.operationskoder.map((operationskod, index) =>
      index === kodIndex ? värde : operationskod,
    );

    return { ...rad, operationskoder: uppdateradeKoder };
  });
};

export const läggTillOperationskod = (
  tidigare: BehandlingRad[],
  radId: string,
): BehandlingRad[] => {
  return tidigare.map((rad) =>
    rad.id === radId && rad.behandling === "kirurgi"
      ? { ...rad, operationskoder: [...rad.operationskoder, ""] }
      : rad,
  );
};

export const taBortOperationskod = (
  tidigare: BehandlingRad[],
  radId: string,
  kodIndex: number,
): BehandlingRad[] => {
  return tidigare.map((rad) => {
    if (rad.id !== radId) return rad;

    const återståendeKoder = rad.operationskoder.filter(
      (_, index) => index !== kodIndex,
    );

    return {
      ...rad,
      operationskoder: återståendeKoder.length > 0 ? återståendeKoder : [""],
    };
  });
};

const OPERATIONSKOD_REGEX = /^[a-zA-Z]{2}\d{4}$/;

export const ärGiltigOperationskod = (kod: string) => {
  return OPERATIONSKOD_REGEX.test(kod);
};

export const harOgiltigaFält = (formulär: Formulär) => {
  const ogiltigDiagnos = !formulär.diagnosdatum || !formulär.diagnosgrund;
  if (ogiltigDiagnos) return true;

  const ogiltigUppföljning = formulär.uppföljningar.some(
    (rad) => !rad.datum || rad.ecog === null,
  );
  if (ogiltigUppföljning) return true;

  const ogiltigBehandling = formulär.behandlingar.some(
    (rad) =>
      !rad.behandling ||
      !rad.datum ||
      (rad.behandling === "kirurgi" &&
        rad.operationskoder.some((kod) => !ärGiltigOperationskod(kod))),
  );
  if (ogiltigBehandling) return true;

  return false;
};
