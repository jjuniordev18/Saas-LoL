import {
  FALLBACK_PATCH,
  isDdragonVersion,
  toCurrentPatch,
  type CurrentPatch,
} from "./patch";

const VERSIONS_URL = "https://ddragon.leagueoflegends.com/api/versions.json";

/**
 * Patch vigente segundo o Data Dragon oficial da Riot.
 * A resposta fica em cache por 6 horas (ISR): quando a Riot publica um
 * patch novo, o site passa a exibi-lo sozinho, sem deploy nem workflow.
 * Se a consulta falhar, usa o fallback fixo de patch.ts.
 */
export async function getCurrentPatch(): Promise<CurrentPatch> {
  try {
    const res = await fetch(VERSIONS_URL, {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return FALLBACK_PATCH;
    const versions: unknown = await res.json();
    if (Array.isArray(versions) && isDdragonVersion(versions[0])) {
      return toCurrentPatch(versions[0]);
    }
    return FALLBACK_PATCH;
  } catch {
    return FALLBACK_PATCH;
  }
}
