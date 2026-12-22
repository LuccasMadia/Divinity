"use client";

import { useEffect } from "react";

/** Pinta a página inteira com as cores da peça e devolve o padrão ao sair. */
export function useCorDaPagina(cor: string, corTexto: string) {
  useEffect(() => {
    const raiz = document.documentElement.style;
    raiz.setProperty("--fundo", cor);
    raiz.setProperty("--texto", corTexto);
    return () => {
      raiz.removeProperty("--fundo");
      raiz.removeProperty("--texto");
    };
  }, [cor, corTexto]);
}
