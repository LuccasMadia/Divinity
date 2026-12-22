import Image from "next/image";
import type { CSSProperties } from "react";
import LinkCor from "./LinkCor";
import { colecoes, getPecasDaColecao } from "@/data/products";

export default function Colecoes() {
  return (
    <section
      id="colecoes"
      className="scroll-mt-16 bg-[#f3f2ef] px-3 pb-3 pt-16 text-[#1a1a1a] lg:px-10 lg:pb-10 lg:pt-28"
    >
      <h2 className="nome-peca px-2 pb-8 text-[min(11vw,4.5rem)] lg:px-0 lg:pb-14 lg:text-[min(6.5vw,7rem)]">
        Duas coleções
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
        {colecoes.map(({ slug, nome, capa }) => (
          <li
            key={slug}
            style={
              { "--fundo": capa.cor, "--texto": capa.corTexto } as CSSProperties
            }
          >
            <LinkCor
              href={`/colecao/${slug}`}
              cor={capa.cor}
              className="group block overflow-hidden rounded bg-fundo text-texto focus-visible:outline-[#1a1a1a]"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={capa.imagem}
                  alt={capa.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  style={{ objectPosition: capa.foco }}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-end justify-between gap-3 px-4 py-5 lg:px-6 lg:py-7">
                <h3 className="nome-peca text-[min(9vw,3rem)] sm:text-[min(4.4vw,4.5rem)]">
                  {nome}
                </h3>
                <p className="whitespace-nowrap font-semibold">
                  {getPecasDaColecao(slug).length} peças{" "}
                  <span aria-hidden="true">→</span>
                </p>
              </div>
            </LinkCor>
          </li>
        ))}
      </ul>
    </section>
  );
}
