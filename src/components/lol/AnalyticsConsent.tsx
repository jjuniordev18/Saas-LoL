"use client";

// Google Analytics com consentimento: a tag só carrega depois que o
// visitante aceita no banner (mesmo padrão do blog CodeX // IA).
// Sem NEXT_PUBLIC_GA_ID configurado, nada é renderizado.
import * as React from "react";
import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const STORAGE_KEY = "topo-do-rift-consentimento-analytics";

export function AnalyticsConsent() {
  const [choice, setChoice] = React.useState<"aceito" | "recusado" | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "aceito" || saved === "recusado") setChoice(saved);
    setLoaded(true);
  }, []);

  if (!GA_ID || !loaded) return null;

  const decide = (value: "aceito" | "recusado") => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setChoice(value);
  };

  return (
    <>
      {choice === "aceito" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}
      {choice === null && (
        <div role="dialog" aria-label="Consentimento de cookies" className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-xl flex-col gap-3 rounded-lg border border-frame/60 bg-card p-4 shadow-xl sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            Usamos cookies de medição (Google Analytics) para saber quais guias ajudam mais. Nada é carregado sem o teu aceite. <a href="/privacidade" className="underline hover:text-gold-bright">Privacidade</a>.
          </p>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => decide("recusado")} className="rounded-md border border-frame/60 px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-gold-bright">
              Recusar
            </button>
            <button type="button" onClick={() => decide("aceito")} className="rounded-md bg-gold px-3 py-2 text-sm font-bold text-hex-navy transition-opacity hover:opacity-90">
              Aceitar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
