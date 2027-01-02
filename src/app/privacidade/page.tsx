import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Como o Topo do Rift trata cookies, favoritos e dados de medição.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-black uppercase text-gold-bright">Privacidade</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>O Topo do Rift é um guia de fã, sem cadastro e sem login. Não pedimos nome, e-mail nem qualquer dado pessoal.</p>
        <p>Os favoritos e o tema escolhido ficam salvos apenas no teu navegador (localStorage). Nada disso sai do teu aparelho.</p>
        <p>Usamos Google Analytics para medir visitas de forma agregada, e a tag só carrega depois que você aceita no banner de cookies. Se recusar, nenhuma medição é feita. Você pode apagar a escolha limpando os dados do site no navegador.</p>
        <p>As imagens de campeões, itens e ícones vêm do Data Dragon, serviço oficial da Riot Games. Topo do Rift não é afiliado à Riot Games.</p>
        <p><Link href="/" className="font-medium text-gold-bright hover:underline">Voltar ao guia</Link></p>
      </div>
    </main>
  );
}
