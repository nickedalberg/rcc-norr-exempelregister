import { describe, expect, it } from "@jest/globals";
import {
  harOgiltigaFält,
  läggTillOperationskod,
  taBortOperationskod,
  uppdateraBehandling,
  uppdateraOperationskod,
  uppdateraUppföljning,
  ärGiltigOperationskod,
} from "./RegistreringsFormulärLogik";
import type { BehandlingRad, Formulär, UppföljningRad } from "../types";

describe("uppdateraUppföljning", () => {
  const tidigareRader: UppföljningRad[] = [
    { id: "1", datum: "2026-01-01", ecog: 1 },
    { id: "2", datum: "2026-01-02", ecog: 2 },
  ];
  it("uppdaterar datum på rätt rad", () => {
    const resultat = uppdateraUppföljning(
      tidigareRader,
      "1",
      "datum",
      "2026-02-01",
    );

    expect(resultat).toEqual([
      { id: "1", datum: "2026-02-01", ecog: 1 },
      { id: "2", datum: "2026-01-02", ecog: 2 },
    ]);
  });

  it("uppdaterar ecog på rätt rad", () => {
    const resultat = uppdateraUppföljning(tidigareRader, "2", "ecog", 3);

    expect(resultat).toEqual([
      { id: "1", datum: "2026-01-01", ecog: 1 },
      { id: "2", datum: "2026-01-02", ecog: 3 },
    ]);
  });

  it("uppdaterar ingenting om radId inte matchar något id", () => {
    const resultat = uppdateraUppföljning(tidigareRader, "3", "ecog", 3);

    expect(resultat).toEqual([
      { id: "1", datum: "2026-01-01", ecog: 1 },
      { id: "2", datum: "2026-01-02", ecog: 2 },
    ]);
  });
});

describe("uppdateraBehandling", () => {
  const tidigareRader: BehandlingRad[] = [
    {
      id: "1",
      datum: "2026-01-01",
      behandling: "strålbehandling",
      operationskoder: [""],
    },
    {
      id: "2",
      datum: "2026-01-02",
      behandling: "kirurgi",
      operationskoder: ["AB1234"],
    },
  ];

  it("uppdaterar datum på rätt rad", () => {
    const resultat = uppdateraBehandling(
      tidigareRader,
      "1",
      "datum",
      "2026-02-01",
    );

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-02-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234"],
      },
    ]);
  });

  it("uppdaterar behandling på rätt rad", () => {
    const resultat = uppdateraBehandling(
      tidigareRader,
      "1",
      "behandling",
      "cytostatikabehandling",
    );

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "cytostatikabehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234"],
      },
    ]);
  });

  it("tar bort operationskoder om behandling ändras från kirurgi", () => {
    const resultat = uppdateraBehandling(
      tidigareRader,
      "2",
      "behandling",
      "cytostatikabehandling",
    );

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "cytostatikabehandling",
        operationskoder: [""],
      },
    ]);
  });

  it("uppdaterar ingenting om radId inte matchar något id", () => {
    const resultat = uppdateraBehandling(
      tidigareRader,
      "3",
      "behandling",
      "cytostatikabehandling",
    );

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234"],
      },
    ]);
  });
});

describe("uppdateraOperationskod", () => {
  const tidigareRader: BehandlingRad[] = [
    {
      id: "1",
      datum: "2026-01-01",
      behandling: "strålbehandling",
      operationskoder: [""],
    },
    {
      id: "2",
      datum: "2026-01-02",
      behandling: "kirurgi",
      operationskoder: ["AB1234", "", "CD3456"],
    },
  ];

  it("uppdaterar operationskod på rätt index", () => {
    const resultat = uppdateraOperationskod(tidigareRader, "2", 1, "BC2345");

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234", "BC2345", "CD3456"],
      },
    ]);
  });

  it("uppdaterar ingenting om index inte finns i operationskoder", () => {
    const resultat = uppdateraOperationskod(tidigareRader, "2", 3, "BC2345");

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234", "", "CD3456"],
      },
    ]);
  });
});

describe("läggTillOperationskod", () => {
  const tidigareRader: BehandlingRad[] = [
    {
      id: "1",
      datum: "2026-01-01",
      behandling: "strålbehandling",
      operationskoder: [""],
    },
    {
      id: "2",
      datum: "2026-01-02",
      behandling: "kirurgi",
      operationskoder: ["AB1234", "", "CD3456"],
    },
  ];

  it("lägger till operationskod på rätt rad", () => {
    const resultat = läggTillOperationskod(tidigareRader, "2");

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234", "", "CD3456", ""],
      },
    ]);
  });

  it("lägger inte till operationskod om behandling inte är kirurgi", () => {
    const resultat = läggTillOperationskod(tidigareRader, "1");

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234", "", "CD3456"],
      },
    ]);
  });

  it("gör ingenting om radId inte matchar med något id", () => {
    const resultat = läggTillOperationskod(tidigareRader, "3");

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234", "", "CD3456"],
      },
    ]);
  });
});

describe("taBortOperationskod", () => {
  const tidigareRader: BehandlingRad[] = [
    {
      id: "1",
      datum: "2026-01-01",
      behandling: "strålbehandling",
      operationskoder: [""],
    },
    {
      id: "2",
      datum: "2026-01-02",
      behandling: "kirurgi",
      operationskoder: ["AB1234", "", "CD3456"],
    },
  ];

  it("tar bort operationskod på rätt rad och index", () => {
    const resultat = taBortOperationskod(tidigareRader, "2", 2);

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234", ""],
      },
    ]);
  });

  it("operationskod blir en tom sträng när sista operationskoden tas bort", () => {
    const radMedEnKod: BehandlingRad[] = [
      {
        id: "1",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234"],
      },
    ];

    const resultat = taBortOperationskod(radMedEnKod, "1", 0);

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: [""],
      },
    ]);
  });

  it("gör ingenting om index inte finns", () => {
    const resultat = taBortOperationskod(tidigareRader, "2", 3);

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234", "", "CD3456"],
      },
    ]);
  });

  it("gör ingenting om radId inte matchar något id", () => {
    const resultat = taBortOperationskod(tidigareRader, "3", 2);

    expect(resultat).toEqual([
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234", "", "CD3456"],
      },
    ]);
  });
});

describe("ärGiltigOperationskod", () => {
  it("returnerar true för två bokstäver följt av fyra siffror", () => {
    expect(ärGiltigOperationskod("AB1234")).toBe(true);
    expect(ärGiltigOperationskod("ab1234")).toBe(true);
  });

  it("returnerar false för felaktigt format eller längd", () => {
    expect(ärGiltigOperationskod("")).toBe(false);
    expect(ärGiltigOperationskod("A1234")).toBe(false);
    expect(ärGiltigOperationskod("ABC1234")).toBe(false);
    expect(ärGiltigOperationskod("AB123")).toBe(false);
    expect(ärGiltigOperationskod("1234AB")).toBe(false);
  });
});

describe("harOgiltigaFält", () => {
  const giltigtFormulär: Formulär = {
    diagnosgrund: "Röntgen",
    diagnosdatum: "2026-01-01",
    behandlingar: [
      {
        id: "1",
        datum: "2026-01-01",
        behandling: "strålbehandling",
        operationskoder: [""],
      },
      {
        id: "2",
        datum: "2026-01-02",
        behandling: "kirurgi",
        operationskoder: ["AB1234"],
      },
    ],
    uppföljningar: [
      { id: "1", datum: "2026-01-01", ecog: 1 },
      { id: "2", datum: "2026-01-02", ecog: 2 },
    ],
  };
  it("returnerar false när alla fält är giltiga", () => {
    expect(harOgiltigaFält(giltigtFormulär)).toBe(false);
  });

  it("returnerar true när diagnosdatum eller diagnosgrund saknas", () => {
    expect(harOgiltigaFält({ ...giltigtFormulär, diagnosdatum: "" })).toBe(
      true,
    );
    expect(harOgiltigaFält({ ...giltigtFormulär, diagnosgrund: "" })).toBe(
      true,
    );
  });

  it("returnerar true när uppföljningar saknar datum eller ecog", () => {
    expect(
      harOgiltigaFält({
        ...giltigtFormulär,
        uppföljningar: giltigtFormulär.uppföljningar.map((rad, index) =>
          index === 0 ? { ...rad, datum: "" } : rad,
        ),
      }),
    ).toBe(true);

    expect(
      harOgiltigaFält({
        ...giltigtFormulär,
        uppföljningar: giltigtFormulär.uppföljningar.map((rad, index) =>
          index === 0 ? { ...rad, ecog: null } : rad,
        ),
      }),
    ).toBe(true);
  });

  it("returnerar true när behandlingar saknar datum eller behandling", () => {
    expect(
      harOgiltigaFält({
        ...giltigtFormulär,
        behandlingar: giltigtFormulär.behandlingar.map((rad, index) =>
          index === 0 ? { ...rad, datum: "" } : rad,
        ),
      }),
    ).toBe(true);

    expect(
      harOgiltigaFält({
        ...giltigtFormulär,
        behandlingar: giltigtFormulär.behandlingar.map((rad, index) =>
          index === 0 ? { ...rad, behandling: "" } : rad,
        ),
      }),
    ).toBe(true);
  });

  it("returnerar true när kirurgi har felaktig operationskod", () => {
    expect(
      harOgiltigaFält({
        ...giltigtFormulär,
        behandlingar: giltigtFormulär.behandlingar.map((rad, index) =>
          index === 1
            ? {
                ...rad,
                operationskoder: rad.operationskoder.map((kod) =>
                  kod === "AB1234" ? "A123" : kod,
                ),
              }
            : rad,
        ),
      }),
    ).toBe(true);
  });
});
