"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import LinkCor from "./LinkCor";
import { formatPrice, getVitrine, type Colecao } from "@/data/products";

// A mesma condição prende a cena no CSS (.vitrine, em globals.css).
const PRESA =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";
const SOLTA =
  "(prefers-reduced-motion: no-preference) and (max-width: 1023.98px), (prefers-reduced-motion: no-preference) and (max-height: 559.98px)";

const cores = (cor: string, corTexto: string) =>
  ({ "--fundo": cor, "--texto": corTexto }) as CSSProperties;

export default function VitrineColecao({ colecao }: { colecao: Colecao }) {
  const { slug, nome, capa } = colecao;
  const trilho = useRef<HTMLDivElement>(null);
  const irAoFim = useRef<(() => void) | null>(null);

  useEffect(() => {
    let ativo = true;
    let desfazer = () => {};

    // Carregado à parte para não pesar na abertura da página.
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        const raiz = trilho.current;
        if (!ativo || !raiz) return;
        gsap.registerPlugin(ScrollTrigger);
        const itens = gsap.utils.toArray<HTMLElement>("[data-item]", raiz);
        const mm = gsap.matchMedia();

        // O quadrado de cor avança da esquerda e depois recua, abrindo a foto.
        const revelar = (
          tl: gsap.core.Timeline,
          item: HTMLElement,
          inicio: number
        ) => {
          tl.fromTo(
            item,
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6 },
            inicio
          );
          const cor = item.querySelector("[data-cor]");
          if (cor)
            tl.fromTo(
              cor,
              { scaleX: 1 },
              { scaleX: 0, duration: 0.6 },
              inicio + 0.6
            );
        };

        mm.add(PRESA, () => {
          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: raiz,
              start: "top 64px",
              end: "bottom bottom",
              scrub: 0.4,
            },
          });
          itens.forEach((item, i) => revelar(tl, item, 0.15 + i * 0.8));
          // Folga no fim para ver as quatro antes de a cena soltar.
          tl.to({}, { duration: 0.6 });
          irAoFim.current = () => {
            const st = tl.scrollTrigger;
            if (st && st.progress < 1) window.scrollTo({ top: st.end });
          };
          return () => {
            irAoFim.current = null;
          };
        });

        mm.add(SOLTA, () => {
          itens.forEach((item) => {
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: item,
                start: "top 92%",
                end: "top 50%",
                scrub: 0.4,
              },
            });
            revelar(tl, item, 0);
          });
        });

        desfazer = () => mm.revert();
      })
      // Sem a animação, os produtos simplesmente já aparecem.
      .catch(() => {});

    return () => {
      ativo = false;
      desfazer();
    };
  }, []);

  return (
    <div ref={trilho} data-colecao={slug} className="vitrine">
      <div className="vitrine-palco">
        <div className="vitrine-conteudo">
          <h2 className="nome-peca pb-5 text-[min(12vw,4.5rem)] lg:pb-6 lg:text-[min(5vw,4.5rem)]">
            {nome}
          </h2>
          <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
            <LinkCor
              data-capa
              href={`/colecao/${slug}`}
              cor={capa.cor}
              className="group relative block aspect-square overflow-hidden rounded focus-visible:outline-[#1a1a1a]"
            >
              <Image
                src={capa.imagem}
                alt={capa.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                style={{ objectPosition: capa.foco }}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span
                style={cores(capa.cor, capa.corTexto)}
                className="absolute bottom-0 left-0 rounded-tr bg-fundo px-5 py-3 font-semibold text-texto"
              >
                Ver coleção <span aria-hidden="true">→</span>
              </span>
            </LinkCor>
            <ul
              className="grid grid-cols-2 gap-3 lg:gap-4"
              onFocus={(e) => {
                // Pelo teclado, leva até o ponto em que os produtos aparecem.
                if (e.target.matches(":focus-visible")) irAoFim.current?.();
              }}
            >
              {getVitrine(colecao).map(({ peca, comFoto }) => (
                <li
                  key={peca.slug}
                  data-item
                  style={cores(peca.cor, peca.corTexto)}
                  className="aspect-square overflow-hidden rounded"
                >
                  <LinkCor
                    href={`/produto/${peca.slug}`}
                    cor={peca.cor}
                    className="group flex h-full flex-col bg-fundo text-texto focus-visible:-outline-offset-[6px]"
                  >
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                      {comFoto && (
                        <>
                          <Image
                            src={peca.imagem}
                            alt={peca.alt}
                            fill
                            sizes="(min-width: 1024px) 25vw, 50vw"
                            style={{ objectPosition: peca.foco }}
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <span
                            data-cor
                            aria-hidden="true"
                            className="absolute -inset-px origin-left scale-x-0 bg-fundo"
                          />
                        </>
                      )}
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 px-3 py-2.5 lg:px-4 lg:py-3">
                      <h3 className="font-semibold">{peca.nomeCurto}</h3>
                      <p>{formatPrice(peca.price)}</p>
                    </div>
                  </LinkCor>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
