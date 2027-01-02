import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Map } from "lucide-react";
import { RiftMap } from "@/components/lol/RiftMap";

export const metadata: Metadata = {
  title: "Mapa do Summoner's Rift",
  description: "O mapa 5v5 do League of Legends com rotas, acampamentos da selva, objetivos épicos e wards, com foco na rota superior.",
  alternates: { canonical: "/mapa" },
};

export default function MapaPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <Link href="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-gold-bright">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar ao guia
      </Link>
      <div className="mb-8 flex items-center gap-3">
        <Map className="h-6 w-6 text-gold" aria-hidden="true" />
        <div>
          <h1 className="section-underline font-display text-2xl font-bold text-gold-bright">O Summoner&apos;s Rift</h1>
          <p className="mt-2 text-sm text-muted-foreground">As 3 rotas, os 12 acampamentos da selva, objetivos épicos e wards — onde a rota superior se encaixa no jogo.</p>
        </div>
      </div>
      <RiftMap />
    </main>
  );
}
