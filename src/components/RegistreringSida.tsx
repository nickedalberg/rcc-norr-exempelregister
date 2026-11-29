import { useState } from "react";
import { RegistreringsFormulär } from "./RegistreringsFormulär";
import { Canceranmälan } from "./Canceranmälan";
import type { Flik, Formulär } from "../types";

export const RegistreringSida = () => {
  const [aktivFlik, setAktivFlik] = useState<Flik>("Formulär");
  const [sparatFormulär, setSparatFormulär] = useState<Formulär | null>(null);

  const hanteraSpara = (data: Formulär) => {
    window.inca = data;
    setSparatFormulär(data);
  };

  const högstaEcog = () => {
    if (!sparatFormulär) return null;

    return sparatFormulär.uppföljningar.reduce<number | null>(
      (max, nuvarande) => {
        if (nuvarande.ecog === null) return max;
        return max === null || nuvarande.ecog > max ? nuvarande.ecog : max;
      },
      null,
    );
  };

  return (
    <div>
      <h1>{aktivFlik}</h1>
      <button
        type="button"
        className={aktivFlik === "Formulär" ? "flik-knapp aktiv" : "flik-knapp"}
        onClick={() => setAktivFlik("Formulär")}
      >
        Formulär
      </button>
      <button
        type="button"
        className={
          aktivFlik === "Canceranmälan" ? "flik-knapp aktiv" : "flik-knapp"
        }
        onClick={() => setAktivFlik("Canceranmälan")}
      >
        Canceranmälan
      </button>
      {aktivFlik === "Formulär" ? (
        <RegistreringsFormulär
          startData={sparatFormulär}
          onSpara={hanteraSpara}
        />
      ) : (
        <Canceranmälan
          datum={sparatFormulär?.diagnosdatum ?? ""}
          högstaEcog={högstaEcog()}
        />
      )}
    </div>
  );
};
