"use client";

import { useCorDaPagina } from "@/lib/useCorDaPagina";

/** Para páginas renderizadas no servidor pintarem também o fundo do body. */
export default function CorDaPagina(props: { cor: string; corTexto: string }) {
  useCorDaPagina(props.cor, props.corTexto);
  return null;
}
