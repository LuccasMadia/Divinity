import test from "node:test";
import assert from "node:assert/strict";
import { statSync } from "node:fs";
import {
  colecoes,
  destaques,
  getPecasDaColecao,
  getVitrine,
  getVizinhos,
  products,
} from "../data/products.ts";
import { buildWhatsAppUrl } from "../lib/whatsapp.ts";

// Contraste da WCAG 2.
function luminancia(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contraste(a, b) {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
}

test("são 8 peças, com a Over Fé primeiro e cores todas diferentes", () => {
  assert.equal(products.length, 8);
  assert.equal(products[0].slug, "camiseta-over-fe");
  assert.equal(new Set(products.map((p) => p.cor)).size, 8);
});

test("todo par de cores tem contraste de 4,5 ou mais", () => {
  for (const p of products) assert.ok(contraste(p.cor, p.corTexto) >= 4.5, p.slug);
});

test("toda foto existe e não está vazia", () => {
  for (const p of products) assert.ok(statSync("public" + p.imagem).size > 0, p.slug);
});

test("são duas coleções com 4 peças cada, sem repetir", () => {
  assert.deepEqual(colecoes.map((c) => c.slug), ["feminina", "masculina"]);
  const pecas = colecoes.flatMap((c) => getPecasDaColecao(c.slug));
  assert.deepEqual(colecoes.map((c) => getPecasDaColecao(c.slug).length), [4, 4]);
  assert.equal(new Set(pecas.map((p) => p.slug)).size, products.length);
});

test("a capa de cada coleção é uma peça dela", () => {
  for (const c of colecoes) assert.equal(c.capa.colecao, c.slug);
});

test("a vitrine tem 4 peças e não repete a foto da capa", () => {
  for (const c of colecoes) {
    const itens = getVitrine(c);
    assert.equal(itens.length, 4);
    const semFoto = itens.filter((i) => !i.comFoto);
    assert.deepEqual(semFoto.map((i) => i.peca.slug), [c.capa.slug]);
  }
});

test("a abertura mostra 4 peças, duas de cada coleção, com a Over Fé primeiro", () => {
  assert.equal(destaques.length, 4);
  assert.equal(destaques[0].slug, "camiseta-over-fe");
  for (const c of colecoes)
    assert.equal(destaques.filter((p) => p.colecao === c.slug).length, 2);
});

test("vizinhos dão a volta dentro da mesma coleção", () => {
  const pecas = getPecasDaColecao("feminina");
  assert.equal(getVizinhos(pecas[0].slug).anterior.slug, pecas[3].slug);
  assert.equal(getVizinhos(pecas[3].slug).proxima.slug, pecas[0].slug);
});

test("mensagem do WhatsApp diz que é teste e leva peça e tamanho", () => {
  const url = new URL(buildWhatsAppUrl("Camiseta Over Fé", "M"));
  assert.equal(url.pathname, "/5567998746300");
  assert.equal(
    url.searchParams.get("text"),
    "Olá! Estou vendo o site demonstrativo Divinity e testei o pedido: Camiseta Over Fé, tamanho M."
  );
});
