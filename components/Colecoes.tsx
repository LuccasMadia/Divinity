"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import LinkCor from "./LinkCor";
import {
  colecoes,
  formatPrice,
  getVitrine,
  type Colecao,
  type SlugColecao,
} from "@/data/products";

// A mesma condição prende a cena no CSS (.cena, em globals.css).
const PRESA =
  "(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";
const SOLTA =
  "(prefers-reduced-motion: no-preference) and (max-width: 1023.98px), (prefers-reduced-motion: no-preference) and (max-height: 559.98px)";

type Momento = "juntas" | SlugColecao;

const cores = (cor: string, corTexto: string) =>
  ({ "--fundo": cor, "--texto": corTexto }) as CSSProperties;

/**
 * No computador, a rolagem conduz a cena: as duas coleções lado a lado; a
 * masculina sai pela direita e abre as prévias da feminina; volta; a feminina
 * sai pela esquerda e abre as prévias da masculina.
 */
export default function Colecoes() {
  const cena = useRef<HTMLDivElement>(null);
  const irAte = useRef<((momento: Momento) => void) | null>(null);
  const [semAnimacao, setSemAnimacao] = useState(false);

  useEffect(() => {
    let ativo = true;
    let desfazer = () => {};

    // Carregado à parte para não pesar na abertura da página.
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        const raiz = cena.current;
        if (!ativo || !raiz) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();
        const itensDe = (slug: SlugColecao) =>
          gsap.utils.toArray<HTMLElement>(
            `[data-previas="${slug}"] [data-item]`,
            raiz
          );

        // O quadrado de cor avança e depois recua para o mesmo lado, abrindo
        // a foto.
        const revelar = (
          tl: gsap.core.Timeline,
          item: HTMLElement,
          inicio: number,
          paraEsquerda = false
        ) => {
          tl.fromTo(
            item,
            {
              clipPath: paraEsquerda
                ? "inset(0% 0% 0% 100%)"
                : "inset(0% 100% 0% 0%)",
            },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6 },
            inicio
          );
          const cor = item.querySelector("[data-cor]");
          if (cor)
            tl.fromTo(
              cor,
              {
                scaleX: 1,
                transformOrigin: paraEsquerda ? "right center" : "left center",
              },
              { scaleX: 0, duration: 0.6 },
              inicio + 0.6
            );
        };

        mm.add(PRESA, () => {
          const feminina = raiz.querySelector<HTMLElement>(
            '[data-colecao="feminina"]'
          );
          const masculina = raiz.querySelector<HTMLElement>(
            '[data-colecao="masculina"]'
          );
          if (!feminina || !masculina) return;

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: raiz,
              start: "top 64px",
              end: "bottom bottom",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          });

          tl.to(
            masculina,
            { x: () => raiz.clientWidth - masculina.offsetLeft, duration: 1 },
            0.4
          );
          itensDe("feminina").forEach((item, i) =>
            revelar(tl, item, 1 + i * 0.45)
          );
          tl.addLabel("feminina", 3.8);
          tl.to(masculina, { x: 0, duration: 1 }, 4.1);

          tl.to(
            feminina,
            {
              x: () => -(feminina.offsetLeft + feminina.offsetWidth),
              duration: 1,
            },
            5.6
          );
          // Abre a partir da foto masculina: primeiro a coluna da direita.
          const [a, b, c, d] = itensDe("masculina");
          [b, a, d, c].forEach((item, i) =>
            revelar(tl, item, 6.2 + i * 0.45, true)
          );
          // Folga no fim para ver as quatro antes de a cena soltar.
          tl.to({}, { duration: 0.6 });

          irAte.current = (momento) => {
            const st = tl.scrollTrigger;
            if (!st) return;
            const parte = {
              juntas: 0,
              feminina: tl.labels.feminina / tl.duration(),
              masculina: 1,
            }[momento];
            window.scrollTo({ top: st.start + (st.end - st.start) * parte });
          };
          return () => {
            irAte.current = null;
          };
        });

        mm.add(SOLTA, () => {
          [...itensDe("feminina"), ...itensDe("masculina")].forEach((item) => {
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
      // Sem a animação, a cena se desmonta e tudo aparece de uma vez.
      .catch(() => {
        if (ativo) setSemAnimacao(true);
      });

    return () => {
      ativo = false;
      desfazer();
    };
  }, []);

  /** Pelo teclado, leva a cena até o ponto em que o item focado aparece. */
  const aoFocar = (momento: Momento) => (e: React.FocusEvent) => {
    if (e.target.matches(":focus-visible")) irAte.current?.(momento);
  };

  return (
    <section
      id="colecoes"
      aria-label="Coleções"
      className="scroll-mt-16 bg-[#f3f2ef] text-[#1a1a1a]"
    >
      <div
        ref={cena}
        data-cena
        className={`cena ${semAnimacao ? "" : "cena-presa"}`}
      >
        <div className="cena-palco">
          <div className="cena-grade">
            {colecoes.map((colecao) => (
              <Metades key={colecao.slug} colecao={colecao} aoFocar={aoFocar} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Metades({
  colecao,
  aoFocar,
}: {
  colecao: Colecao;
  aoFocar: (momento: Momento) => (e: React.FocusEvent) => void;
}) {
  const { slug, nome, capa } = colecao;

  return (
    <>
      <div data-colecao={slug} onFocus={aoFocar("juntas")}>
        <h2 className="nome-peca pb-5 text-[min(12vw,4.5rem)] lg:pb-6 lg:text-[min(5vw,4.5rem)]">
          {nome}
        </h2>
        <LinkCor
          data-capa={slug}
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
      </div>
      <ul
        data-previas={slug}
        aria-label={`Peças da coleção ${nome}`}
        className="grid grid-cols-2 gap-3 lg:gap-4"
        onFocus={aoFocar(slug)}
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
    </>
  );
}
