"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import PedidoPeca from "./PedidoPeca";
import { formatPrice, type Product } from "@/data/products";
import { direcaoDoGesto, proximoIndice } from "@/lib/troca";
import { useCorDaPagina } from "@/lib/useCorDaPagina";

// Ritmo da troca: a cor avança sobre a foto, segura um instante enquanto tudo
// muda por baixo, e recua.
const AVANCO = 450;
const PAUSA = 180;
const ESPERA_FOTO = 2500;

export default function Abertura({ products }: { products: Product[] }) {
  // `alvo` é a peça escolhida (miniaturas respondem na hora); `indice` é a que
  // aparece, e só muda quando a cor já cobriu a foto.
  const [alvo, setAlvo] = useState(0);
  const [indice, setIndice] = useState(0);
  const [coberta, setCoberta] = useState(false);
  const [tamanho, setTamanho] = useState("M");
  // As outras fotos só entram depois que a página carregou, para não
  // disputar rede com a primeira.
  const [carregarTodas, setCarregarTodas] = useState(false);
  const miniaturas = useRef<HTMLDivElement>(null);
  const fotos = useRef<(HTMLImageElement | null)[]>([]);
  const alvoAtual = useRef(0);
  const relogio = useRef<ReturnType<typeof setTimeout>>();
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

  useEffect(() => () => clearTimeout(relogio.current), []);

  // Mantém a miniatura ativa visível na fileira, sem rolar a página.
  useEffect(() => {
    const fileira = miniaturas.current;
    const botao = fileira?.children[alvo] as HTMLElement | undefined;
    if (!fileira || !botao) return;
    fileira.scrollLeft =
      botao.offsetLeft - (fileira.clientWidth - botao.offsetWidth) / 2;
  }, [alvo]);

  function irPara(novo: number) {
    if (novo === alvoAtual.current) return;
    alvoAtual.current = novo;
    setAlvo(novo);
    clearTimeout(relogio.current);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndice(novo);
      return;
    }
    setCoberta(true);
    relogio.current = setTimeout(() => {
      setIndice(novo);
      descobrir(novo, performance.now() + ESPERA_FOTO);
    }, AVANCO);
  }

  /** Recua a cor assim que a foto nova estiver pronta (ou acabar o prazo). */
  function descobrir(novo: number, prazo: number) {
    relogio.current = setTimeout(() => {
      const pronta = fotos.current[novo]?.complete;
      if (pronta || performance.now() > prazo) setCoberta(false);
      else descobrir(novo, prazo);
    }, PAUSA);
  }

  const andar = (passo: 1 | -1) =>
    irPara(proximoIndice(alvoAtual.current, passo, products.length));

  function aoTeclar(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const novo = proximoIndice(
      alvo,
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
      className="flex min-h-[calc(100svh-4rem)] flex-col bg-fundo text-texto lg:grid lg:h-[calc(100svh-4rem)] lg:min-h-[600px] lg:grid-cols-2"
    >
      <div
        className="relative min-h-[240px] flex-1 [touch-action:pan-y_pinch-zoom] overflow-hidden lg:order-2 lg:h-auto"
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
          if (!ativa && i !== alvo && !carregarTodas) return null;
          return (
            <Image
              key={p.slug}
              ref={(el) => {
                fotos.current[i] = el;
              }}
              src={p.imagem}
              alt={ativa ? p.alt : ""}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "eager"}
              sizes="(min-width: 1024px) 50vw, 100vw"
              style={{ objectPosition: p.foco }}
              className={`object-cover ${ativa ? "" : "invisible"}`}
            />
          );
        })}
        <div
          data-cortina
          aria-hidden="true"
          style={{ transitionDuration: `${AVANCO}ms` }}
          className={`absolute -inset-px z-[2] origin-bottom bg-fundo transition-transform ease-[cubic-bezier(0.7,0,0.2,1)] lg:origin-left ${
            coberta ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100"
          }`}
        />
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

      <div className="flex min-w-0 flex-col justify-between gap-2 px-5 pb-2 pt-4 lg:gap-7 lg:px-10 lg:pb-8 lg:pt-10">
        <div className="relative lg:my-auto">
          <h1
            aria-live="polite"
            className="nome-peca text-[min(13.6vw,6rem)] lg:text-[min(6.5vw,8.5rem)]"
          >
            {primeira}
            <br />
            {resto.join(" ")}
          </h1>
          <p className="mt-3 hidden min-h-[3.25rem] max-w-[36ch] text-lg leading-snug lg:mt-5 lg:block [@media(min-height:740px)]:block">
            {peca.description}
          </p>
          <p
            data-preco
            className="absolute right-0 top-0 mb-4 text-xl font-semibold lg:static lg:mt-4 lg:text-2xl"
          >
            {formatPrice(peca.price)}
          </p>
          <div className="mt-4 lg:mt-0">
            <PedidoPeca
              product={peca}
              tamanho={tamanho}
              onTamanho={setTamanho}
            />
          </div>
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
              aria-pressed={i === alvo}
              onClick={() => irPara(i)}
              className={`relative h-14 w-12 shrink-0 lg:h-20 lg:w-16 overflow-hidden rounded ${
                i === alvo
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
