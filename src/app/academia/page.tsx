import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, GraduationCap } from "lucide-react";
import { TopAcademy } from "@/components/lol/TopAcademy";

export const metadata: Metadata = {
  title: "Academia do Topo — Macro 101",
  description: "Controle de onda, timers de objetivo, metas de farm e uso correto do Teleporte na rota superior do League of Legends.",
  alternates: { canonical: "/academia" },
};

export default function AcademiaPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <Link href="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-gold-bright">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar ao guia
      </Link>
      <div className="mb-6 flex items-center gap-3">
        <GraduationCap className="h-6 w-6 text-gold" aria-hidden="true" />
        <div>
          <h1 className="section-underline font-display text-2xl font-bold text-gold-bright">Academia do Topo — Macro 101</h1>
          <p className="mt-2 text-sm text-muted-foreground">O que separa iniciantes de veteranos: controle de onda, timers de objetivo, metas de farm e o uso correto do Teleporte.</p>
        </div>
      </div>
      <TopAcademy />
    </main>
  );
}
