"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import PedidoPeca from "./PedidoPeca";
import { formatPrice, type Product } from "@/data/products";
import { direcaoDoGesto, proximoIndice } from "@/lib/troca";
import { useCorDaPagina } from "@/lib/useCorDaPagina";

export default function Abertura({ products }: { products: Product[] }) {
  const [{ indice, anterior }, setAtiva] = useState<{
    indice: number;
    anterior: number | null;
  }>({ indice: 0, anterior: null });
  const [tamanho, setTamanho] = useState("M");
  // As outras fotos só entram depois que a página carregou, para não
  // disputar rede com a primeira.
  const [carregarTodas, setCarregarTodas] = useState(false);
  const miniaturas = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);

  const peca = products[indice];
  useCorDaPagina(peca.cor, peca.corTexto);

  useEffect(() => {
    const liberar = () => setCarregarTodas(true);
    if (document.readyState === "complete") {
      liberar();
      return;
    }
    window.addEventListener("load", liberar);
    return () => window.removeEventListener("load", liberar);
  }, []);

  // Mantém a miniatura ativa visível na fileira, sem rolar a página.
  useEffect(() => {
    const fileira = miniaturas.current;
    const botao = fileira?.children[indice] as HTMLElement | undefined;
    if (!fileira || !botao) return;
    fileira.scrollLeft =
      botao.offsetLeft - (fileira.clientWidth - botao.offsetWidth) / 2;
  }, [indice]);

  const irPara = (novo: number) =>
    setAtiva((a) =>
      a.indice === novo ? a : { indice: novo, anterior: a.indice }
    );
  const andar = (passo: 1 | -1) =>
    setAtiva((a) => ({
      indice: proximoIndice(a.indice, passo, products.length),
      anterior: a.indice,
    }));

  function aoTeclar(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const novo = proximoIndice(
      indice,
      e.key === "ArrowRight" ? 1 : -1,
      products.length
    );
    irPara(novo);
    (miniaturas.current?.children[novo] as HTMLElement).focus({
      preventScroll: true,
    });
  }

  const [primeira, ...resto] = peca.nomeCurto.split(" ");

  return (
    <section
      aria-label="Peça em destaque"
      className="grid bg-fundo text-texto lg:h-[calc(100svh-4rem)] lg:min-h-[600px] lg:grid-cols-2"
    >
      <div
        className="relative h-[58svh] min-h-[340px] [touch-action:pan-y_pinch-zoom] overflow-hidden lg:order-2 lg:h-auto"
        onTouchStart={(e) => {
          // Com dois dedos é pinça (zoom), não troca de peça.
          const t = e.touches[0];
          toque.current =
            e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchCancel={() => {
          toque.current = null;
        }}
        onTouchEnd={(e) => {
          if (!toque.current) return;
          const t = e.changedTouches[0];
          const passo = direcaoDoGesto(
            t.clientX - toque.current.x,
            t.clientY - toque.current.y
          );
          toque.current = null;
          if (passo) andar(passo);
        }}
      >
        {products.map((p, i) => {
          const ativa = i === indice;
          if (!ativa && i !== anterior && !carregarTodas) return null;
          return (
            <Image
              key={p.slug}
              src={p.imagem}
              alt={ativa ? p.alt : ""}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "eager"}
              sizes="(min-width: 1024px) 50vw, 100vw"
              style={{ objectPosition: p.foco }}
              className={`object-cover ${
                ativa
                  ? `z-[2] ${anterior === null ? "" : "foto-entra"}`
                  : i === anterior
                    ? "z-[1]"
                    : "invisible"
              }`}
            />
          );
        })}
        <div className="absolute bottom-4 right-4 z-[3] flex gap-2">
          <button
            type="button"
            aria-label="Peça anterior"
            onClick={() => andar(-1)}
            className="h-12 w-12 rounded bg-fundo text-xl text-texto focus-visible:-outline-offset-[6px]"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Próxima peça"
            onClick={() => andar(1)}
            className="h-12 w-12 rounded bg-fundo text-xl text-texto focus-visible:-outline-offset-[6px]"
          >
            →
          </button>
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-7 px-5 pb-10 pt-6 lg:px-10 lg:pb-8 lg:pt-10">
        <div className="lg:my-auto">
          <h1
            aria-live="polite"
            className="nome-peca text-[min(13.6vw,6rem)] lg:text-[min(6.5vw,8.5rem)]"
          >
            {primeira}
            <br />
            {resto.join(" ")}
          </h1>
          <p className="mt-5 min-h-[3.25rem] max-w-[36ch] text-lg leading-snug">
            {peca.description}
          </p>
          <p className="mb-4 mt-4 text-2xl font-semibold">
            {formatPrice(peca.price)}
          </p>
          <PedidoPeca product={peca} tamanho={tamanho} onTamanho={setTamanho} />
        </div>
        <div
          ref={miniaturas}
          role="group"
          aria-label="Escolher peça"
          onKeyDown={aoTeclar}
          className="relative -mx-5 flex gap-2 overflow-x-auto px-5 py-1.5 lg:-mx-1.5 lg:px-1.5"
        >
          {products.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={p.nomeCurto}
              aria-pressed={i === indice}
              onClick={() => irPara(i)}
              className={`relative h-20 w-16 shrink-0 overflow-hidden rounded ${
                i === indice
                  ? "ring-[3px] ring-texto"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={p.imagem}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
                style={{ objectPosition: p.foco }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
