"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Product } from "@/data/products";

const DURACAO = 450;
// Se a rota não abrir (rede caiu, por exemplo), devolve a tela à pessoa.
const LIMITE = 5000;

export default function LinkPeca({
  product,
  className,
  children,
}: {
  product: Product;
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const camada = useRef<HTMLElement | null>(null);
  const href = `/produto/${product.slug}`;

  // A limpeza roda quando a rota muda ou o link sai da tela.
  useEffect(() => {
    const remover = () => {
      camada.current?.remove();
      camada.current = null;
    };
    window.addEventListener("pageshow", remover);
    return () => {
      window.removeEventListener("pageshow", remover);
      remover();
    };
  }, [pathname]);

  function aoClicar(e: React.MouseEvent<HTMLAnchorElement>) {
    const novaAba = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    const parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (e.button !== 0 || novaAba || parado) return;
    e.preventDefault();
    if (document.querySelector("[data-camada-cor]")) return;

    const r = e.currentTarget.getBoundingClientRect();
    const recorte = `inset(${Math.max(r.top, 0)}px ${Math.max(innerWidth - r.right, 0)}px ${Math.max(innerHeight - r.bottom, 0)}px ${Math.max(r.left, 0)}px)`;
    const div = document.createElement("div");
    div.dataset.camadaCor = "";
    div.style.cssText = `position:fixed;inset:0;z-index:50;background:${product.cor}`;
    document.body.append(div);
    camada.current = div;
    setTimeout(() => div.remove(), LIMITE);
    div
      .animate([{ clipPath: recorte }, { clipPath: "inset(0)" }], {
        duration: DURACAO,
        easing: "cubic-bezier(0.7, 0, 0.2, 1)",
      })
      .finished.then(() => router.push(href))
      .catch(() => {});
  }

  return (
    <Link href={href} onClick={aoClicar} className={className}>
      {children}
    </Link>
  );
}
