import { describe, expect, it } from "vitest";
import {
  displayPatchFromDdragon,
  displayPatchFromSnapshot,
  isDdragonVersion,
  toCurrentPatch,
} from "../patch";

describe("displayPatchFromDdragon", () => {
  it("converte a numeração do Data Dragon para a da Riot", () => {
    expect(displayPatchFromDdragon("16.24.1")).toBe("26.24");
    expect(displayPatchFromDdragon("16.21.1")).toBe("26.21");
    expect(displayPatchFromDdragon("17.1.1")).toBe("27.01");
  });

  it("devolve a entrada como está se não for uma versão válida", () => {
    expect(displayPatchFromDdragon("abc")).toBe("abc");
  });
});

describe("displayPatchFromSnapshot", () => {
  it("aceita snapshot curto e versão completa", () => {
    expect(displayPatchFromSnapshot("16.21")).toBe("26.21");
    expect(displayPatchFromSnapshot("16.24.1")).toBe("26.24");
  });
});

describe("isDdragonVersion / toCurrentPatch", () => {
  it("valida o formato x.y.z", () => {
    expect(isDdragonVersion("16.24.1")).toBe(true);
    expect(isDdragonVersion("16.24")).toBe(false);
    expect(isDdragonVersion(16241)).toBe(false);
  });

  it("monta o patch atual com rótulo de exibição", () => {
    expect(toCurrentPatch("16.24.1")).toEqual({
      ddragonVersion: "16.24.1",
      displayPatch: "26.24",
    });
  });
});
