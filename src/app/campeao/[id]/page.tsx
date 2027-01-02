import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CHAMPIONS, getChampionById } from "@/lib/lol";
import { ChampionDetail } from "@/components/lol/ChampionDetail";

export function generateStaticParams() {
  return CHAMPIONS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const champion = getChampionById(id);
  if (!champion) return {};
  const splashKey = /^[a-z]+$/.test(champion.image) ? champion.image.charAt(0).toUpperCase() + champion.image.slice(1) : champion.image;
  const title = `${champion.name} Top — Build, Runas e Matchups`;
  const description = `Build de ${champion.name} na rota superior: itens, runas, feitiços, ordem de habilidades e matchups. ${champion.summary}`;
  return {
    title,
    description,
    alternates: { canonical: `/campeao/${champion.id}` },
    openGraph: { title, description, type: "article", images: [{ url: `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${splashKey}_0.jpg`, width: 1215, height: 717, alt: champion.name }] },
  };
}

export default async function ChampionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const champion = getChampionById(id);
  if (!champion) notFound();
  const related = CHAMPIONS.filter((c) => c.id !== champion.id && c.classes.some((cl) => champion.classes.includes(cl))).slice(0, 6);
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <Link href="/#campeoes" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-gold-bright">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos os campeões
      </Link>
      <ChampionDetail champion={champion} />
      <nav aria-label="Campeões relacionados" className="mt-10 border-t border-frame/40 pt-6">
        <h2 className="font-display text-lg font-bold text-gold-bright">Outros campeões do topo</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {related.map((c) => (
            <li key={c.id}>
              <Link href={`/campeao/${c.id}`} className="inline-block rounded-full border border-frame/60 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold-bright">
                {c.name} Top
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
