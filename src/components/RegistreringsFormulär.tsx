import { useState } from "react";
import "../App.css";
import {
  type BehandlingRad,
  type UppföljningRad,
  type RegistreringsFormulärProps,
  type Diagnosgrund,
  type Ecog,
  type Formulär,
  DIAGNOSGRUND_ALTERNATIV,
  ECOG_ALTERNATIV,
  type UppföljningsFält,
  type BehandlingsFält,
  BEHANDLING_ALTERNATIV,
} from "../types";
import {
  harOgiltigaFält,
  läggTillOperationskod,
  taBortOperationskod,
  uppdateraBehandling,
  uppdateraOperationskod,
  uppdateraUppföljning,
  ärGiltigOperationskod,
} from "./RegistreringsFormulärLogik";

const skapaUppföljning = (): UppföljningRad => ({
  id: crypto.randomUUID(),
  datum: "",
  ecog: null,
});

const skapaBehandling = (): BehandlingRad => ({
  id: crypto.randomUUID(),
  datum: "",
  behandling: "",
  operationskoder: [""],
});

export const RegistreringsFormulär = ({
  startData,
  onSpara,
}: RegistreringsFormulärProps) => {
  const [diagnosdatum, setDiagnosdatum] = useState(
    startData?.diagnosdatum ?? "",
  );
  const [diagnosgrund, setDiagnosgrund] = useState<Diagnosgrund>(
    startData?.diagnosgrund ?? "",
  );
  const [behandlingar, setBehandlingar] = useState<BehandlingRad[]>(
    () => startData?.behandlingar ?? [],
  );
  const [uppföljningar, setUppföljningar] = useState<UppföljningRad[]>(
    () => startData?.uppföljningar ?? [],
  );
  const [visaFel, setVisaFel] = useState(false);
  const [ärSparat, setÄrSparat] = useState(false);

  const hanteraLäggTillUppföljning = () => {
    setÄrSparat(false);
    setVisaFel(false);
    setUppföljningar((tidigare) => [...tidigare, skapaUppföljning()]);
  };

  const hanteraLäggTillBehandling = () => {
    setÄrSparat(false);
    setVisaFel(false);
    setBehandlingar((tidigare) => [...tidigare, skapaBehandling()]);
  };

  const hanteraLäggTillOperationskod = (radId: string) => {
    setÄrSparat(false);
    setVisaFel(false);
    setBehandlingar((tidigare) => läggTillOperationskod(tidigare, radId));
  };

  const hanteraTaBortUppföljning = (radId: string) => {
    setÄrSparat(false);
    setUppföljningar((tidigare) => tidigare.filter((rad) => rad.id !== radId));
  };

  const hanteraTaBortBehandling = (radId: string) => {
    setÄrSparat(false);
    setBehandlingar((tidigare) => tidigare.filter((rad) => rad.id !== radId));
  };

  const hanteraTaBortOperationskod = (radId: string, kodIndex: number) => {
    setÄrSparat(false);
    setBehandlingar((tidigare) =>
      taBortOperationskod(tidigare, radId, kodIndex),
    );
  };

  const hanteraUppdateraUppföljning = (
    radId: string,
    fält: UppföljningsFält,
    värde: string | Ecog,
  ) => {
    setÄrSparat(false);
    setUppföljningar((tidigare) =>
      uppdateraUppföljning(tidigare, radId, fält, värde),
    );
  };

  const hanteraUppdateraBehandling = (
    radId: string,
    fält: BehandlingsFält,
    värde: string,
  ) => {
    setÄrSparat(false);
    setBehandlingar((tidigare) =>
      uppdateraBehandling(tidigare, radId, fält, värde),
    );
  };

  const hanteraUppdateraOperationskod = (
    radId: string,
    kodIndex: number,
    värde: string,
  ) => {
    setÄrSparat(false);
    setBehandlingar((tidigare) =>
      uppdateraOperationskod(tidigare, radId, kodIndex, värde),
    );
  };

  const byggFormulär = (): Formulär => ({
    diagnosgrund,
    diagnosdatum,
    uppföljningar,
    behandlingar,
  });

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    const formulär = byggFormulär();
    if (harOgiltigaFält(formulär)) {
      setVisaFel(true);
      return;
    }

    setVisaFel(false);
    setÄrSparat(true);
    onSpara(formulär);
  };

  return (
    <div className="formulär-container">
      <form onSubmit={handleSubmit}>
        <div className="flex-justify-centrerad">
          <fieldset className="flex-align-centrerad">
            <legend>Diagnos</legend>
            <label>Diagnosgrund:</label>
            <div
              className={visaFel && !diagnosgrund ? "ogiltigt-fält" : undefined}
            >
              {DIAGNOSGRUND_ALTERNATIV.map((alternativ) => (
                <label key={alternativ}>
                  <input
                    type="radio"
                    checked={diagnosgrund === alternativ}
                    onChange={() => setDiagnosgrund(alternativ)}
                  />
                  {alternativ}
                </label>
              ))}
            </div>
            <label className="label">Diagnosdatum:</label>
            <input
              className={visaFel && !diagnosdatum ? "ogiltigt-fält" : undefined}
              type="date"
              value={diagnosdatum}
              onChange={(e) => setDiagnosdatum(e.target.value)}
            ></input>
          </fieldset>
        </div>

        <div className="formulär-kolumner">
          <section className="formulär-kolumn">
            {behandlingar.map((rad, index) => (
              <div key={rad.id}>
                <fieldset className="flex-align-centrerad">
                  <legend>Behandling {index + 1}:</legend>
                  <label>Behandling:</label>
                  <select
                    className={
                      visaFel && !rad.behandling ? "ogiltigt-fält" : undefined
                    }
                    value={rad.behandling}
                    onChange={(e) =>
                      hanteraUppdateraBehandling(
                        rad.id,
                        "behandling",
                        e.target.value,
                      )
                    }
                  >
                    <option value="" disabled>
                      Välj behandling
                    </option>
                    {BEHANDLING_ALTERNATIV.map((alternativ) => (
                      <option key={alternativ.värde} value={alternativ.värde}>
                        {alternativ.namn}
                      </option>
                    ))}
                  </select>
                  <label className="label">Datum:</label>
                  <input
                    type="date"
                    className={
                      visaFel && !rad.datum ? "ogiltigt-fält" : undefined
                    }
                    value={rad.datum}
                    onChange={(e) =>
                      hanteraUppdateraBehandling(
                        rad.id,
                        "datum",
                        e.target.value,
                      )
                    }
                  />
                  {behandlingar.length > 0 && (
                    <button
                      type="button"
                      className="ta-bort-knapp"
                      onClick={() => hanteraTaBortBehandling(rad.id)}
                    >
                      Ta bort behandling
                    </button>
                  )}
                  {rad.behandling === "kirurgi" && (
                    <div>
                      {rad.operationskoder.map((kod, kodIndex) => (
                        <div
                          key={`${rad.id}-kod-${kodIndex}`}
                          className="operationskod"
                        >
                          <label>
                            Operationskod:
                            <input
                              className={
                                visaFel && !ärGiltigOperationskod(kod)
                                  ? "ogiltigt-fält"
                                  : undefined
                              }
                              type="text"
                              maxLength={6}
                              size={6}
                              value={kod}
                              placeholder="AB1234"
                              onChange={(e) =>
                                hanteraUppdateraOperationskod(
                                  rad.id,
                                  kodIndex,
                                  e.target.value,
                                )
                              }
                            ></input>
                          </label>
                          {rad.operationskoder.length > 1 && (
                            <button
                              type="button"
                              className="ta-bort-knapp"
                              onClick={() =>
                                hanteraTaBortOperationskod(rad.id, kodIndex)
                              }
                            >
                              Ta bort operationskod
                            </button>
                          )}
                          <div>
                            {visaFel && !ärGiltigOperationskod(kod) && (
                              <span className="hjälptext">
                                Operationskoden måste bestå av två bokstäver
                                (A-Z) följt av fyra siffror, till exempel
                                AB1234.
                              </span>
                            )}
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        className="lägg-till-knapp"
                        onClick={() => hanteraLäggTillOperationskod(rad.id)}
                      >
                        Lägg till operationskod
                      </button>
                    </div>
                  )}
                </fieldset>
              </div>
            ))}
            <button
              type="button"
              className="lägg-till-knapp"
              onClick={hanteraLäggTillBehandling}
            >
              Lägg till behandling
            </button>
          </section>

          <section className="formulär-kolumn">
            {uppföljningar.map((rad, index) => (
              <div key={rad.id}>
                <fieldset className="flex-align-centrerad">
                  <legend>Uppföljning {index + 1}:</legend>

                  <label>ECOG:</label>
                  <div
                    className={
                      visaFel && rad.ecog === null ? "ogiltigt-fält" : undefined
                    }
                  >
                    {ECOG_ALTERNATIV.map((alternativ) => (
                      <label key={alternativ}>
                        <input
                          type="radio"
                          checked={rad.ecog === alternativ}
                          onChange={() =>
                            hanteraUppdateraUppföljning(
                              rad.id,
                              "ecog",
                              alternativ,
                            )
                          }
                        />
                        {alternativ}
                      </label>
                    ))}
                  </div>
                  <label className="label">Datum:</label>
                  <input
                    type="date"
                    className={
                      visaFel && !rad.datum ? "ogiltigt-fält" : undefined
                    }
                    value={rad.datum}
                    onChange={(e) =>
                      hanteraUppdateraUppföljning(
                        rad.id,
                        "datum",
                        e.target.value,
                      )
                    }
                  />
                  <button
                    type="button"
                    className="ta-bort-knapp"
                    onClick={() => hanteraTaBortUppföljning(rad.id)}
                  >
                    Ta bort uppföljning
                  </button>
                </fieldset>
              </div>
            ))}

            <button
              type="button"
              className="lägg-till-knapp"
              onClick={hanteraLäggTillUppföljning}
            >
              Lägg till uppföljning
            </button>
          </section>
        </div>
        <button type="submit" className="lägg-till-knapp">
          Spara
        </button>
        {visaFel && (
          <span className="hjälptext">
            Ett eller flera fält saknar värde eller är inkorrekt ifyllda
          </span>
        )}
        {ärSparat && (
          <span className="bekräftelsetext">Formuläret är sparat</span>
        )}
      </form>
    </div>
  );
};
