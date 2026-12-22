import Image from "next/image";
import type { CSSProperties } from "react";
import LinkCor from "./LinkCor";
import { formatPrice, type Product } from "@/data/products";

export default function GradePecas({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {products.map((p) => (
        <li
          key={p.slug}
          style={{ "--fundo": p.cor, "--texto": p.corTexto } as CSSProperties}
        >
          <LinkCor
            href={`/produto/${p.slug}`}
            cor={p.cor}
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
              <h2 className="font-semibold lg:text-lg">{p.nomeCurto}</h2>
              <p>{formatPrice(p.price)}</p>
            </div>
          </LinkCor>
        </li>
      ))}
    </ul>
  );
}
