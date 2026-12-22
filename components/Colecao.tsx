import Image from "next/image";
import type { CSSProperties } from "react";
import LinkPeca from "./LinkPeca";
import { formatPrice, type Product } from "@/data/products";

export default function Colecao({ products }: { products: Product[] }) {
  return (
    <section
      id="colecao"
      className="scroll-mt-16 bg-[#f3f2ef] px-3 pb-3 pt-20 text-[#1a1a1a] lg:px-10 lg:pb-10 lg:pt-28"
    >
      <h2 className="nome-peca px-2 pb-10 text-[min(12vw,4.5rem)] lg:px-0 lg:pb-14 lg:text-[min(6.5vw,7rem)]">
        A coleção inteira
      </h2>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {products.map((p) => (
          <li
            key={p.slug}
            style={{ "--fundo": p.cor, "--texto": p.corTexto } as CSSProperties}
          >
            <LinkPeca
              product={p}
              className="group block h-full overflow-hidden rounded bg-fundo text-texto focus-visible:outline-[#1a1a1a]"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={p.imagem}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  style={{ objectPosition: p.foco }}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 px-3 py-4 lg:px-4">
                <h3 className="font-semibold lg:text-lg">{p.nomeCurto}</h3>
                <p>{formatPrice(p.price)}</p>
              </div>
            </LinkPeca>
          </li>
        ))}
      </ul>
    </section>
  );
}
