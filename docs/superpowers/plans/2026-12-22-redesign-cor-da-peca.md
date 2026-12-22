# Redesign "Cor da peça" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refazer o front da Divinity para que a página inteira assuma a cor da peça ativa, no computador e no celular.

**Architecture:** Cada produto carrega sua cor de fundo e de texto. Um contêiner define `--fundo` e `--texto`, e todos os componentes usam só essas variáveis. A abertura é um componente cliente com a peça ativa em estado; o resto é renderizado no servidor.

**Tech Stack:** Next.js 14 (App Router), React 18, TypeScript, Tailwind 3, GSAP 3. Testes com `node --test` (Node 24+), sem dependência nova.

**Spec:** `docs/superpowers/specs/2026-12-22-redesign-cor-da-peca-design.md`

## Global Constraints

- Só front: sem backend, carrinho, pagamento ou categorias novas.
- Contraste mínimo de 4,5:1 em cada par fundo/texto.
- Letra única: Archivo, com eixo de largura (`wdth`).
- Endereços `/produto/camiseta-over-*` não mudam.
- Com `prefers-reduced-motion: reduce`, toda troca é instantânea.
- Nenhum rosto cortado em 375, 768 e 1440 px.
- Textos em português do Brasil. O rodapé identifica o site como projeto demonstrativo feito por Luccas Madia, com link para `https://www.luccasmadia.com.br`.
- Trabalho na branch `redesign-cor-da-peca`. Nada de push para `master` sem ok do Lucca.

## Review Focus

1. Cliques rápidos em várias miniaturas: fica a última escolhida, com cor, foto, nome e preço da mesma peça (Task 3).
2. Rolar a página com o dedo sobre a foto: a página rola e a peça não troca (Task 3).
3. "Over Esperança" em 375 px: o nome não vaza nem cria rolagem lateral (Task 3).
4. Trocar de peça depois de escolher o tamanho: o tamanho é mantido e a mensagem do WhatsApp leva a peça nova (Task 3).
5. Voltar no navegador depois de abrir uma peça: a home aparece inteira, sem ficar coberta pela cor da transição (Task 5).

## Arquivos

| Arquivo | Papel |
|---|---|
| `data/products.ts` | Produtos, cores, corte da foto, peça vizinha |
| `lib/whatsapp.ts` | Número e mensagem |
| `lib/troca.ts` | Regras puras: próximo índice e gesto de deslizar |
| `components/Abertura.tsx` | Abertura com a peça ativa |
| `components/PedidoPeca.tsx` | Tamanho + botão do WhatsApp (abertura e página da peça) |
| `components/Colecao.tsx`, `Caimento.tsx`, `TabelaMedidas.tsx` | Seções da home |
| `components/LinkPeca.tsx` | Link que faz a cor tomar a tela |
| `components/Header.tsx`, `Footer.tsx` | Menu (com versão celular) e rodapé |

---

### Task 1: Dados, cores e WhatsApp

**Files:** Modify `data/products.ts`, `lib/whatsapp.ts`, `package.json`. Create `tests/dados.test.mjs`. Delete `lib/placeholder.ts`, `public/images/hero.webp` e os 6 `.webp` de 0 byte (saias, shorts, tops).

**Interfaces — Produces:**
- `interface Product { slug; name; nomeCurto; price: number; imagem: string; alt: string; foco: string; description; sizes: string[]; cor: string; corTexto: string }` (os demais são `string`; `foco` é um `object-position`)
- `products: Product[]`, começando pela Over Fé
- `getProductBySlug(slug: string): Product | undefined`
- `getVizinhos(slug: string): { anterior: Product; proxima: Product }`, circular
- `formatPrice(v: number): string`
- `buildWhatsAppUrl(productName: string, size: string): string`

- [ ] **Step 1:** Adicionar o script `"test": "node --test tests/"` e escrever os testes, que importam `../data/products.ts` e `../lib/whatsapp.ts`:

```js
test('são 8 peças, com a Over Fé primeiro e cores todas diferentes', () => {
  assert.equal(products.length, 8);
  assert.equal(products[0].slug, 'camiseta-over-fe');
  assert.equal(new Set(products.map((p) => p.cor)).size, 8);
});
test('todo par de cores tem contraste de 4,5 ou mais', () => {
  for (const p of products) assert.ok(contraste(p.cor, p.corTexto) >= 4.5, p.slug);
});
test('toda foto existe e não está vazia', () => {
  for (const p of products) assert.ok(statSync('public' + p.imagem).size > 0, p.slug);
});
test('vizinhos dão a volta', () => {
  const ultima = products.at(-1);
  assert.equal(getVizinhos('camiseta-over-fe').anterior.slug, ultima.slug);
  assert.equal(getVizinhos(ultima.slug).proxima.slug, 'camiseta-over-fe');
});
test('mensagem do WhatsApp diz que é teste e leva peça e tamanho', () => {
  const url = new URL(buildWhatsAppUrl('Camiseta Over Fé', 'M'));
  assert.equal(url.pathname, '/5567998746300');
  assert.equal(url.searchParams.get('text'),
    'Olá! Estou vendo o site demonstrativo Divinity e testei o pedido: Camiseta Over Fé, tamanho M.');
});
```

`contraste(a, b)` é a fórmula WCAG 2, escrita no próprio teste.

- [ ] **Step 2:** `npm install` e `npm test`. Esperado: FAIL.
- [ ] **Step 3:** Implementar. Cores exatamente como na tabela da spec. Descrições de até 90 caracteres, só com o que a foto mostra. O número `5511999999999` some do código.
- [ ] **Step 4:** `npm test`. Esperado: 5 passam.
- [ ] **Step 5:** Commit `feat: cores por peça e pedido demonstrativo`.

### Task 2: Base visual, menu e rodapé

**Files:** Modify `app/layout.tsx`, `app/globals.css`, `tailwind.config.ts`, `components/Header.tsx`, `components/Footer.tsx`.

**Interfaces — Produces:**
- Cores Tailwind `fundo` e `texto`, ligadas a `var(--fundo)` e `var(--texto)`; valores iniciais em `:root` são os da Over Fé
- Classe `.nome-peca`: Archivo 700, `font-stretch: 125%`, entrelinha 0,9
- `<Header />` e `<Footer />`, sem props, que herdam as cores do contêiner

- [ ] **Step 1:** Trocar Playfair/Inter por `Archivo` do `next/font/google`, com `axes: ["wdth"]`. Remover as cores antigas do Tailwind.
- [ ] **Step 2:** Header com links `/#colecao`, `/#caimento` e `/#sobre-o-projeto`. Abaixo de 640 px, um botão "Menu" com `aria-expanded` abre a lista; Esc e clique em um link fecham.
- [ ] **Step 3:** Footer com `id="sobre-o-projeto"` e o texto: "Projeto demonstrativo feito por Luccas Madia. A Divinity não é uma loja real." O nome leva a `https://www.luccasmadia.com.br`. Sem link de Instagram.
- [ ] **Step 4:** `npx tsc --noEmit`. Esperado: erros só em componentes que as Tasks 3 a 5 substituem.
- [ ] **Step 5:** Commit `feat: base visual, menu no celular e rodapé demonstrativo`.

### Task 3: Abertura

**Files:** Create `lib/troca.ts`, `tests/troca.test.mjs`, `components/Abertura.tsx`, `components/PedidoPeca.tsx`. Modify `app/page.tsx`. Delete `Hero`, `AboutSection`, `ValuesSection`, `CatalogSection`, `CategoryFilter`, `ProductGrid`, `ProductCard`, `SizeSelector`, `WhatsAppButton`.

**Interfaces:**
- Consumes: `products`, `formatPrice`, `buildWhatsAppUrl` (Task 1)
- Produces: `proximoIndice(atual: number, passo: 1 | -1, total: number): number`; `direcaoDoGesto(dx: number, dy: number): 1 | -1 | 0`; `<PedidoPeca product tamanho onTamanho />`; `<Abertura products />`

- [ ] **Step 1:** Testes:

```js
test('o índice dá a volta', () => {
  assert.equal(proximoIndice(7, 1, 8), 0);
  assert.equal(proximoIndice(0, -1, 8), 7);
});
test('deslizar para a esquerda avança e para a direita volta', () => {
  assert.equal(direcaoDoGesto(-80, 10), 1);
  assert.equal(direcaoDoGesto(80, 10), -1);
});
test('rolagem vertical e toque curto não trocam a peça', () => {
  assert.equal(direcaoDoGesto(-60, 90), 0);
  assert.equal(direcaoDoGesto(-20, 0), 0);
});
```

- [ ] **Step 2:** `npm test`. Esperado: FAIL. Implementar `lib/troca.ts` (mínimo de 48 px, com `|dx| > |dy|`). `npm test`. Esperado: PASS.
- [ ] **Step 3:** Implementar `PedidoPeca`: tamanhos como botões com `aria-pressed`, alvo de 44 px, e o link "Pedir pelo WhatsApp".
- [ ] **Step 4:** Implementar `Abertura`. A partir de 1024 px, duas metades na altura da tela (mínimo de 600 px); abaixo disso, foto em cima com 58svh. Estado único `{ indice, tamanho }`, com tamanho inicial M. Setas do teclado funcionam quando o foco está nas miniaturas. `touch-action: pan-y` na foto. Cor em 0,6 s por CSS; a foto entra de `scale(1.06)` por GSAP, com `overwrite: true`. Uma região `aria-live="polite"` anuncia o nome da peça. Só a primeira foto usa `priority`.
- [ ] **Step 5:** Com `npm run dev -- -p 3200`, conferir no navegador os itens 1 a 4 do Review Focus, em 375 e 1440 px.
- [ ] **Step 6:** Commit `feat: abertura com a cor da peça`.

### Task 4: Coleção e Caimento

**Files:** Create `components/Colecao.tsx`, `components/Caimento.tsx`, `components/TabelaMedidas.tsx`. Modify `app/page.tsx`.

**Interfaces:**
- Consumes: `products`, `formatPrice`
- Produces: `<TabelaMedidas />`, `<Colecao products />` (`id="colecao"`), `<Caimento />` (`id="caimento"`)

- [ ] **Step 1:** Coleção: 2 colunas, 4 a partir de 1024 px. Cada cartão define suas próprias `--fundo` e `--texto`, com foto, nome curto e preço, e é um link só. A seção tem fundo fixo `#f3f2ef` e texto `#1a1a1a`, para as cores dos cartões aparecerem.
- [ ] **Step 2:** Caimento: foto da Over Fé e três informações: "Tecido: algodão encorpado", "Gola: canelada e firme", "Modelagem: ombro caído e manga até o cotovelo".
- [ ] **Step 3:** Tabela com `<caption>` "Medidas da peça em centímetros": largura P 56, M 59, G 62, GG 65; comprimento P 72, M 74, G 76, GG 78.
- [ ] **Step 4:** Conferir em 375, 768 e 1440 px: sem rolagem lateral e nenhum rosto cortado; ajustar `foco` onde precisar.
- [ ] **Step 5:** Commit `feat: coleção em cores e seção de caimento`.

### Task 5: Página da peça e transição

**Files:** Create `components/LinkPeca.tsx`, `components/PainelPeca.tsx`, `app/not-found.tsx`. Modify `app/produto/[slug]/page.tsx`, `components/Colecao.tsx`. Delete `ProductGallery`, `ProductPurchasePanel`.

**Interfaces:**
- Consumes: `getProductBySlug`, `getVizinhos`, `PedidoPeca`, `TabelaMedidas`
- Produces: `<LinkPeca product className>{children}</LinkPeca>`; `<PainelPeca product />`, cliente, que guarda o tamanho

- [ ] **Step 1:** Página com `generateStaticParams` e `generateMetadata` (título "Camiseta Over Fé | Divinity"). As cores vão no contêiner já no HTML do servidor. Conteúdo: foto, nome, preço, descrição, pedido, medidas e links para a anterior e a próxima.
- [ ] **Step 2:** `LinkPeca`: um `next/link` normal que, no clique simples, cobre a tela com a cor da peça a partir do cartão (0,45 s) e então navega. Ctrl/Cmd+clique e botão do meio abrem nova aba, sem efeito. A camada sai quando a rota muda e também em `pageshow`.
- [ ] **Step 3:** `not-found.tsx`: "Essa peça não está na coleção" e link "Ver a coleção".
- [ ] **Step 4:** Conferir no navegador: ida, voltar (item 5 do Review Focus), Ctrl+clique e `/produto/nao-existe` com status 404.
- [ ] **Step 5:** Commit `feat: página da peça na cor dela, com transição`.

### Task 6: Conferência final

- [ ] **Step 1:** `npm test`, `npx tsc --noEmit` e `npm run build`. Esperado: tudo sem erro.
- [ ] **Step 2:** `git grep -nE "5511999999999|placeholder|hero.webp|playfair|goldtext" -- app components data lib`. Esperado: nada.
- [ ] **Step 3:** Com `npm start -- -p 3200`, percorrer home, 8 peças e 404 em 375, 768 e 1440 px, só com o teclado, e com movimento reduzido. Nenhum erro no console.
- [ ] **Step 4:** Lighthouse no celular, home e uma peça: desempenho e acessibilidade de 90 ou mais.
- [ ] **Step 5:** Mostrar ao Lucca rodando no PC. Publicar só com o ok dele.
