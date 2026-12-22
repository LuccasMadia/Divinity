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

// Onde não há mouse, as prévias surgem com a rolagem. O caso com mouse está
// em globals.css (.cena-grade).
const SEM_MOUSE = ["(max-width: 1023.98px)", "(hover: none)", "(pointer: coarse)"]
  .map((c) => `(prefers-reduced-motion: no-preference) and ${c}`)
  .join(", ");

// Tempos em ms: intenção antes de abrir, tolerância antes de fechar e quanto a
// foto leva para voltar (a mesma duração do CSS).
const ABRIR = 120;
const FECHAR = 250;
const VOLTA = 700;

const cores = (cor: string, corTexto: string) =>
  ({ "--fundo": cor, "--texto": corTexto }) as CSSProperties;

/**
 * Com mouse: as duas coleções lado a lado; passar em uma faz a outra sair da
 * tela e abre as prévias no lugar dela. Sem mouse: prévias embaixo de cada foto.
 */
export default function Colecoes() {
  const cena = useRef<HTMLDivElement>(null);
  const [aberta, setAberta] = useState<SlugColecao | null>(null);
  const abertaAtual = useRef<SlugColecao | null>(null);
  const fechadaEm = useRef(-VOLTA);
  const relogio = useRef<ReturnType<typeof setTimeout>>();

  function mudar(nova: SlugColecao | null) {
    clearTimeout(relogio.current);
    if (!nova && abertaAtual.current) fechadaEm.current = performance.now();
    abertaAtual.current = nova;
    setAberta(nova);
  }

  function aoEntrarNaFoto(slug: SlugColecao, e: React.PointerEvent) {
    // Com uma coleção aberta, a outra foto só está de passagem.
    if (e.pointerType !== "mouse" || abertaAtual.current) return;
    clearTimeout(relogio.current);
    const voltando = fechadaEm.current + VOLTA - performance.now();
    relogio.current = setTimeout(() => mudar(slug), Math.max(ABRIR, voltando));
  }

  function aoSair() {
    clearTimeout(relogio.current);
    relogio.current = setTimeout(() => mudar(null), FECHAR);
  }

  function aoFocar(slug: SlugColecao, e: React.FocusEvent) {
    if (e.target.matches(":focus-visible")) mudar(slug);
  }

  useEffect(() => {
    if (!window.matchMedia(SEM_MOUSE).matches) return;
    let ativo = true;
    let desfazer = () => {};

    // Carregado à parte para não pesar na abertura da página.
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        const raiz = cena.current;
        if (!ativo || !raiz) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();

        // O quadrado de cor avança da esquerda e depois recua, abrindo a foto.
        mm.add(SEM_MOUSE, () => {
          gsap.utils.toArray<HTMLElement>("[data-item]", raiz).forEach((item) => {
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: item,
                start: "top 92%",
                end: "top 50%",
                scrub: 0.4,
              },
            });
            tl.fromTo(
              item,
              { clipPath: "inset(0% 100% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)" }
            );
            const cor = item.querySelector("[data-cor]");
            if (cor) tl.fromTo(cor, { scaleX: 1 }, { scaleX: 0 });
          });
        });

        desfazer = () => mm.revert();
      })
      // Sem a animação, as prévias simplesmente já aparecem.
      .catch(() => {});

    return () => {
      ativo = false;
      desfazer();
    };
  }, []);

  useEffect(() => () => clearTimeout(relogio.current), []);

  return (
    <section
      id="colecoes"
      aria-label="Coleções"
      className="scroll-mt-16 bg-[#f3f2ef] text-[#1a1a1a]"
    >
      <div ref={cena} data-cena className="cena">
        <div
          className="cena-grade"
          data-aberta={aberta ?? undefined}
          onPointerEnter={() => {
            if (abertaAtual.current) clearTimeout(relogio.current);
          }}
          onPointerLeave={aoSair}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) mudar(null);
          }}
        >
          {colecoes.map((colecao) => (
            <Metades
              key={colecao.slug}
              colecao={colecao}
              aoEntrarNaFoto={aoEntrarNaFoto}
              aoFocar={aoFocar}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Metades({
  colecao,
  aoEntrarNaFoto,
  aoFocar,
}: {
  colecao: Colecao;
  aoEntrarNaFoto: (slug: SlugColecao, e: React.PointerEvent) => void;
  aoFocar: (slug: SlugColecao, e: React.FocusEvent) => void;
}) {
  const { slug, nome, capa } = colecao;

  return (
    <>
      <div
        data-colecao={slug}
        onPointerEnter={(e) => aoEntrarNaFoto(slug, e)}
        onFocus={(e) => aoFocar(slug, e)}
      >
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
        onFocus={(e) => aoFocar(slug, e)}
      >
        {getVitrine(colecao).map(({ peca, comFoto }, i) => (
          <li
            key={peca.slug}
            data-item
            style={
              {
                ...cores(peca.cor, peca.corTexto),
                // Abre primeiro quem está ao lado da foto da coleção.
                "--ordem": slug === "feminina" ? i : i ^ 1,
              } as CSSProperties
            }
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
