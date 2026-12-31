// Patch atual do League of Legends.
//
// A Riot numera os patches pelo ano (ex.: 26.24 em 2026, 27.01 em 2027),
// enquanto o Data Dragon usa a numeração interna (ex.: 16.24.1, 17.1.1).
// A conversão é: ano = major + 10, patch = minor com dois dígitos.
//
// O valor abaixo é só o fallback usado se a consulta ao Data Dragon
// falhar; em produção a versão vem de versions.json (ver patch-server.ts)
// e se atualiza sozinha a cada patch novo, sem deploy.
export const FALLBACK_DDRAGON_VERSION = "16.24.1";

export interface CurrentPatch {
  /** Versão do Data Dragon, ex.: "16.24.1" — usada nas URLs de ícones. */
  ddragonVersion: string;
  /** Patch como a Riot anuncia, ex.: "26.24". */
  displayPatch: string;
}

const DDRAGON_VERSION_RE = /^(\d+)\.(\d+)\.(\d+)$/;

export function isDdragonVersion(value: unknown): value is string {
  return typeof value === "string" && DDRAGON_VERSION_RE.test(value);
}

/** "16.24.1" -> "26.24"; "17.1.1" -> "27.01". Entrada inválida volta como está. */
export function displayPatchFromDdragon(ddragonVersion: string): string {
  const match = DDRAGON_VERSION_RE.exec(ddragonVersion);
  if (!match) return ddragonVersion;
  const year = Number(match[1]) + 10;
  const patch = match[2].padStart(2, "0");
  return `${year}.${patch}`;
}

/** Snapshot curado "16.21" -> "26.21" (rótulo do patch dos dados fixos). */
export function displayPatchFromSnapshot(snapshot: string): string {
  return displayPatchFromDdragon(
    snapshot.split(".").length === 2 ? `${snapshot}.1` : snapshot
  );
}

export function toCurrentPatch(ddragonVersion: string): CurrentPatch {
  return {
    ddragonVersion,
    displayPatch: displayPatchFromDdragon(ddragonVersion),
  };
}

export const FALLBACK_PATCH: CurrentPatch = toCurrentPatch(FALLBACK_DDRAGON_VERSION);
