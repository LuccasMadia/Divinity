"use client";

import { useState } from "react";
import PedidoPeca from "./PedidoPeca";
import type { Product } from "@/data/products";
import { useCorDaPagina } from "@/lib/useCorDaPagina";

export default function PainelPeca({ product }: { product: Product }) {
  const [tamanho, setTamanho] = useState("M");
  useCorDaPagina(product.cor, product.corTexto);

  return (
    <PedidoPeca product={product} tamanho={tamanho} onTamanho={setTamanho} />
  );
}
