"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#colecoes", texto: "Coleções" },
  { href: "/#caimento", texto: "Caimento" },
  { href: "/#sobre-o-projeto", texto: "Sobre o projeto" },
];

export default function Header() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  return (
    <header className="sticky top-0 z-30 bg-fundo text-texto">
      <div className="flex h-16 items-center justify-between px-5 lg:px-10">
        <Link href="/" className="nome-peca py-2 text-xl">
          Divinity
        </Link>
        <nav aria-label="Principal" className="hidden gap-8 sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 underline-offset-4 hover:underline"
            >
              {link.texto}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          onClick={() => setAberto(!aberto)}
          className="-mr-3 h-11 px-3 font-semibold sm:hidden"
        >
          {aberto ? "Fechar" : "Menu"}
        </button>
      </div>
      <nav
        id="menu-celular"
        aria-label="Menu"
        hidden={!aberto}
        className="absolute inset-x-0 top-full bg-fundo px-5 pb-6 sm:hidden"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setAberto(false)}
            className="nome-peca block py-3 text-3xl"
          >
            {link.texto}
          </Link>
        ))}
      </nav>
    </header>
  );
}
