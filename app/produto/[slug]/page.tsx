import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LinkCor from "@/components/LinkCor";
import PainelPeca from "@/components/PainelPeca";
import TabelaMedidas from "@/components/TabelaMedidas";
import {
  colecoes,
  formatPrice,
  getProductBySlug,
  getVizinhos,
  products,
} from "@/data/products";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | Divinity`,
    description: product.description,
  };
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const { anterior, proxima } = getVizinhos(product.slug);
  const colecao = colecoes.find((c) => c.slug === product.colecao);
  const [primeira, ...resto] = product.nomeCurto.split(" ");

  return (
    <div
      style={
        { "--fundo": product.cor, "--texto": product.corTexto } as CSSProperties
      }
      className="bg-fundo text-texto"
    >
      <Header />
      <main>
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/5] lg:sticky lg:top-16 lg:aspect-auto lg:h-[calc(100svh-4rem)] lg:min-h-[600px]">
            <Image
              src={product.imagem}
              alt={product.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              style={{ objectPosition: product.foco }}
              className="object-cover"
            />
          </div>
          <div className="min-w-0 px-5 pb-16 pt-5 lg:px-16 lg:pt-14">
            {colecao && (
              <Link
                href={`/colecao/${colecao.slug}`}
                className="mb-5 inline-block py-2 font-semibold underline underline-offset-4"
              >
                Coleção {colecao.nome}
              </Link>
            )}
            <h1 className="nome-peca text-[min(13.6vw,6rem)] lg:text-[min(5.8vw,7.5rem)]">
              {primeira}
              <br />
              {resto.join(" ")}
            </h1>
            <p className="mt-6 max-w-[36ch] text-xl leading-snug">
              {product.description}
            </p>
            <p className="mb-5 mt-6 text-2xl font-semibold">
              {formatPrice(product.price)}
            </p>
            <PainelPeca key={product.slug} product={product} />
            <div className="mt-16">
              <TabelaMedidas />
            </div>
          </div>
        </div>
        <nav aria-label="Outras peças" className="grid grid-cols-2">
          {[
            { peca: anterior, rotulo: "← Anterior" },
            { peca: proxima, rotulo: "Próxima →" },
          ].map(({ peca, rotulo }) => (
            <div
              key={rotulo}
              style={
                { "--fundo": peca.cor, "--texto": peca.corTexto } as CSSProperties
              }
            >
              <LinkCor
                href={`/produto/${peca.slug}`}
                cor={peca.cor}
                className="group block h-full bg-fundo focus-visible:-outline-offset-8 px-5 py-10 text-texto lg:px-10 lg:py-16"
              >
                <span className="block">{rotulo}</span>
                <span className="nome-peca mt-3 block text-[min(6vw,3.5rem)] underline-offset-8 group-hover:underline">
                  {peca.nomeCurto}
                </span>
              </LinkCor>
            </div>
          ))}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
