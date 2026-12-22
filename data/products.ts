export type SlugColecao = "feminina" | "masculina";

export interface Product {
  slug: string;
  colecao: SlugColecao;
  name: string;
  nomeCurto: string;
  price: number;
  imagem: string;
  alt: string;
  /** `object-position` da foto: mantém o rosto dentro do corte. */
  foco: string;
  description: string;
  sizes: string[];
  /** Fundo que a página assume quando a peça está ativa. */
  cor: string;
  /** Texto sobre `cor`; contraste mínimo de 4,5:1 (ver tests/dados.test.mjs). */
  corTexto: string;
}

const tamanhos = ["P", "M", "G", "GG"];

// Para trocar uma foto, substitua o arquivo em public/images e ajuste
// `cor`, `corTexto`, `alt` e `foco`.
export const products: Product[] = [
  {
    slug: "camiseta-over-fe",
    colecao: "feminina",
    name: "Camiseta Over Fé",
    nomeCurto: "Over Fé",
    price: 129.9,
    imagem: "/images/camiseta-over-fe.webp",
    alt: "Mulher de cabelo longo com camiseta marrom ampla e calça branca",
    foco: "50% 0%",
    description: "Marrom lisa, de ombro caído e barra longa. Veste solta sem marcar.",
    sizes: tamanhos,
    cor: "#4b2d23",
    corTexto: "#f6e9df",
  },
  {
    slug: "camiseta-over-esperanca",
    colecao: "masculina",
    name: "Camiseta Over Esperança",
    nomeCurto: "Over Esperança",
    price: 129.9,
    imagem: "/images/camiseta-over-esperanca.webp",
    alt: "Homem de cabelo curto com camiseta verde-escura ampla",
    foco: "50% 0%",
    description: "Verde fechado com um detalhe dourado pequeno no peito.",
    sizes: tamanhos,
    cor: "#1b3328",
    corTexto: "#e6f0e4",
  },
  {
    slug: "camiseta-over-luz",
    colecao: "feminina",
    name: "Camiseta Over Luz",
    nomeCurto: "Over Luz",
    price: 129.9,
    imagem: "/images/camiseta-over-luz.webp",
    alt: "Mulher de cabelo escuro com camiseta preta de letras douradas, em fundo vermelho",
    foco: "50% 6%",
    description: "Preta com letras douradas no peito. A mais marcante da coleção.",
    sizes: tamanhos,
    cor: "#7d0c1f",
    corTexto: "#ffe9c9",
  },
  {
    slug: "camiseta-over-paz",
    colecao: "masculina",
    name: "Camiseta Over Paz",
    nomeCurto: "Over Paz",
    price: 134.9,
    imagem: "/images/camiseta-over-paz.webp",
    alt: "Homem de cabelo raspado com camiseta preta, apoiado em um muro claro",
    foco: "50% 0%",
    description: "Preta e discreta, com uma assinatura mínima no peito.",
    sizes: tamanhos,
    cor: "#b9c8d3",
    corTexto: "#17232c",
  },
  {
    slug: "camiseta-over-graca",
    colecao: "masculina",
    name: "Camiseta Over Graça",
    nomeCurto: "Over Graça",
    price: 139.9,
    imagem: "/images/camiseta-over-graca.webp",
    alt: "Homem de óculos escuros com camiseta azul-marinho ampla",
    foco: "50% 0%",
    description: "Azul-marinho com letras douradas finas na altura do peito.",
    sizes: tamanhos,
    cor: "#20273b",
    corTexto: "#e8ebf5",
  },
  {
    slug: "camiseta-over-refugio",
    colecao: "feminina",
    name: "Camiseta Over Refúgio",
    nomeCurto: "Over Refúgio",
    price: 134.9,
    imagem: "/images/camiseta-over-refugio.webp",
    alt: "Mulher sorrindo de cabelo cacheado com camiseta preta de estampa floral",
    foco: "50% 0%",
    description: "Preta com estampa floral grande, para usar com jeans claro.",
    sizes: tamanhos,
    cor: "#d3b18d",
    corTexto: "#24170d",
  },
  {
    slug: "camiseta-over-bencao",
    colecao: "masculina",
    name: "Camiseta Over Bênção",
    nomeCurto: "Over Bênção",
    price: 139.9,
    imagem: "/images/camiseta-over-bencao.webp",
    alt: "Homem de óculos escuros sentado em um banco com camiseta marrom",
    foco: "50% 0%",
    description: "Marrom com letras claras no peito e caimento reto.",
    sizes: tamanhos,
    cor: "#e4e0dc",
    corTexto: "#3a211a",
  },
  {
    slug: "camiseta-over-vida",
    colecao: "feminina",
    name: "Camiseta Over Vida",
    nomeCurto: "Over Vida",
    price: 129.9,
    imagem: "/images/camiseta-over-vida.webp",
    alt: "Mulher de óculos escuros sentada com camiseta verde-sálvia estampada e jeans",
    foco: "50% 0%",
    description: "Verde-sálvia com frase de fé em letras brancas.",
    sizes: tamanhos,
    cor: "#b4c19c",
    corTexto: "#1d2a1a",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

function peca(slug: string): Product {
  const product = getProductBySlug(slug);
  if (!product) throw new Error(`Peça inexistente: ${slug}`);
  return product;
}

export interface Colecao {
  slug: SlugColecao;
  nome: string;
  /** Peça que dá a foto e a cor da coleção. */
  capa: Product;
}

export const colecoes: Colecao[] = [
  { slug: "feminina", nome: "Feminina", capa: peca("camiseta-over-refugio") },
  { slug: "masculina", nome: "Masculina", capa: peca("camiseta-over-graca") },
];

export function getPecasDaColecao(slug: string): Product[] {
  return products.filter((product) => product.colecao === slug);
}

/**
 * Peças ao lado da foto da coleção. A que já é capa vira só um quadrado da
 * sua cor, para a mesma foto não aparecer duas vezes.
 */
export function getVitrine(
  colecao: Colecao
): { peca: Product; comFoto: boolean }[] {
  return getPecasDaColecao(colecao.slug).map((product) => ({
    peca: product,
    comFoto: product.slug !== colecao.capa.slug,
  }));
}

/** Peças da abertura: duas de cada coleção, alternadas. */
export const destaques: Product[] = [
  peca("camiseta-over-fe"),
  peca("camiseta-over-esperanca"),
  peca("camiseta-over-luz"),
  peca("camiseta-over-paz"),
];

/** Peças antes e depois da atual, dentro da coleção; a lista dá a volta. */
export function getVizinhos(slug: string): { anterior: Product; proxima: Product } {
  const pecas = getPecasDaColecao(peca(slug).colecao);
  const i = pecas.findIndex((product) => product.slug === slug);
  const total = pecas.length;
  return {
    anterior: pecas[(i - 1 + total) % total],
    proxima: pecas[(i + 1) % total],
  };
}

export function formatPrice(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
