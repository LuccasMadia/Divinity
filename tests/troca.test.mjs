import test from "node:test";
import assert from "node:assert/strict";
import { direcaoDoGesto, proximoIndice } from "../lib/troca.ts";

test("o índice dá a volta", () => {
  assert.equal(proximoIndice(7, 1, 8), 0);
  assert.equal(proximoIndice(0, -1, 8), 7);
});

test("deslizar para a esquerda avança e para a direita volta", () => {
  assert.equal(direcaoDoGesto(-80, 10), 1);
  assert.equal(direcaoDoGesto(80, 10), -1);
});

test("rolagem vertical e toque curto não trocam a peça", () => {
  assert.equal(direcaoDoGesto(-60, 90), 0);
  assert.equal(direcaoDoGesto(-20, 0), 0);
});
