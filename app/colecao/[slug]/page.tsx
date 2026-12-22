import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import CorDaPagina from "@/components/CorDaPagina";
import Footer from "@/components/Footer";
import GradePecas from "@/components/GradePecas";
import Header from "@/components/Header";
import LinkCor from "@/components/LinkCor";
import { colecoes, getPecasDaColecao } from "@/data/products";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return colecoes.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const colecao = colecoes.find((c) => c.slug === params.slug);
  if (!colecao) return {};
  return {
    title: `Coleção ${colecao.nome} | Divinity`,
    description: `As camisetas de modelagem ampla da coleção ${colecao.nome}.`,
  };
}

export default function ColecaoPage({ params }: Props) {
  const colecao = colecoes.find((c) => c.slug === params.slug);
  const outra = colecoes.find((c) => c.slug !== params.slug);
  if (!colecao || !outra) notFound();

  const { cor, corTexto } = colecao.capa;

  return (
    <div
      style={{ "--fundo": cor, "--texto": corTexto } as CSSProperties}
      className="bg-fundo text-texto"
    >
      <CorDaPagina cor={cor} corTexto={corTexto} />
      <Header />
      <main>
        <h1 className="nome-peca px-5 pb-8 pt-10 text-[min(13.6vw,6rem)] lg:px-10 lg:pb-14 lg:pt-20 lg:text-[min(11vw,12rem)]">
          {colecao.nome}
        </h1>
        <div className="bg-[#f3f2ef] p-3 text-[#1a1a1a] lg:p-10">
          <GradePecas products={getPecasDaColecao(colecao.slug)} />
        </div>
        <div
          style={
            {
              "--fundo": outra.capa.cor,
              "--texto": outra.capa.corTexto,
            } as CSSProperties
          }
        >
          <LinkCor
            href={`/colecao/${outra.slug}`}
            cor={outra.capa.cor}
            className="group block bg-fundo px-5 py-12 text-texto focus-visible:-outline-offset-8 lg:px-10 lg:py-20"
          >
            <span className="block">Ver também a coleção</span>
            <span className="nome-peca mt-3 block text-[min(10vw,5rem)] underline-offset-8 group-hover:underline">
              {outra.nome} <span aria-hidden="true">→</span>
            </span>
          </LinkCor>
        </div>
      </main>
      <Footer />
    </div>
  );
}
