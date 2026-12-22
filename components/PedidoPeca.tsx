import type { Product } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function PedidoPeca({
  product,
  tamanho,
  onTamanho,
}: {
  product: Product;
  tamanho: string;
  onTamanho: (tamanho: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div role="group" aria-label="Tamanho" className="flex w-full gap-2 sm:w-auto">
        {product.sizes.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={t === tamanho}
            onClick={() => onTamanho(t)}
            className={`h-12 min-w-12 flex-1 rounded border-2 border-texto px-2 font-semibold ${
              t === tamanho
                ? "bg-texto text-fundo"
                : "hover:bg-texto hover:text-fundo"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <a
        href={buildWhatsAppUrl(product.name, tamanho)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-full items-center justify-center rounded sm:w-auto bg-texto px-6 font-semibold text-fundo underline-offset-4 hover:underline"
      >
        Pedir pelo WhatsApp
      </a>
    </div>
  );
}
