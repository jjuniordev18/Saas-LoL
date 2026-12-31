"use client";

import * as React from "react";
import { FALLBACK_PATCH, type CurrentPatch } from "@/lib/lol/patch";

const PatchContext = React.createContext<CurrentPatch>(FALLBACK_PATCH);

/**
 * Disponibiliza o patch vigente (resolvido no servidor a partir do
 * Data Dragon) para os componentes client usarem nos rótulos e nas
 * URLs de ícones.
 */
export function PatchProvider({
  patch,
  children,
}: {
  patch: CurrentPatch;
  children: React.ReactNode;
}) {
  return <PatchContext.Provider value={patch}>{children}</PatchContext.Provider>;
}

export function usePatch(): CurrentPatch {
  return React.useContext(PatchContext);
}
