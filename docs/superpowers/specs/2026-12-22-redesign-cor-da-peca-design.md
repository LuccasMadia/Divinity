# Divinity: redesign "Cor da peça"

**Data:** 2026-12-22
**Status:** aprovado pelo Lucca em 2026-12-22; depois ele trocou as fotos de IA pelas que já estão no projeto

Itens marcados com **(minha escolha)** foram decididos por quem escreveu, não pelo Lucca.

## Por que

A Divinity não é uma loja real. É uma demonstração do que o Lucca consegue fazer para uma loja de nicho parecido, e vai para o portfólio e o Instagram dele. O foco é o visual do site, não a marca. O dono de loja que abrir precisa pensar "quero um assim para mim".

## Objetivos

- Abertura que impressiona nos primeiros segundos e rende um bom vídeo.
- Aparência de loja pronta: nada quebrado, nada provisório à vista.
- Mesma qualidade no celular e no computador.

## Fora do escopo

Backend, painel, login, carrinho, pagamento, estoque e novas categorias de produto.

## O que seria um fracasso

- Foto borrada ou mal cortada na abertura.
- Efeito bonito que trava no celular ou atrapalha pedir a peça.
- Alguém achar que é uma loja real e tentar comprar.

## Abordagens avaliadas

| Abordagem | Troca |
|---|---|
| **A: Cor da peça (escolhida)** | Mais impacto; mostra uma peça por vez e depende de boas fotos |
| B: Lookbook | Cara de campanha; depende ainda mais das fotos |
| C: Catálogo rápido | Mais funcional; menos marcante |

O Lucca viu as três funcionando no navegador e escolheu a A. Foi sugerido misturar com a C; ele ficou com a A.

Para as fotos, foram avaliados IA, banco gratuito e fotos próprias. Ele escolheu IA e depois preferiu usar as fotos que já estão no projeto, por ser mais simples.

## A ideia central

Cada peça tem uma cor de fundo e uma cor de texto. A peça ativa define as cores da página inteira. Textos, botões, seleção de tamanho e foco do teclado usam só essas duas cores.

| Peça | De onde vem a cor | Fundo | Texto |
|---|---|---|---|
| Over Fé | camiseta marrom | `#4b2d23` | `#f6e9df` |
| Over Esperança | camiseta verde | `#1b3328` | `#e6f0e4` |
| Over Graça | camiseta azul-marinho | `#20273b` | `#e8ebf5` |
| Over Luz | cenário vermelho | `#7d0c1f` | `#ffe9c9` |
| Over Paz | parede cinza-azulada | `#b9c8d3` | `#17232c` |
| Over Bênção | cenário claro | `#e4e0dc` | `#3a211a` |
| Over Refúgio | parede cor de areia | `#d3b18d` | `#24170d` |
| Over Vida | camiseta verde-sálvia | `#b4c19c` | `#1d2a1a` |

A tabela é **(minha escolha)**. Três camisetas são pretas e duas marrons, por isso parte das cores vem do cenário: assim as oito continuam diferentes. Os tons podem ser ajustados à foto, mantendo contraste de pelo menos 4,5:1.

**Letra:** Archivo, larga e pesada nos nomes das peças, normal nos textos. Substitui Playfair e Inter.

## Página inicial

> **Mudança pedida pelo Lucca (2026-12-22):** as peças se dividem em duas coleções de 4, Feminina e Masculina (nomes escolhidos por quem escreveu). A abertura mostra só 4 peças, duas de cada. No lugar da grade de 8 entram duas fotos quadradas, uma por coleção, que levam a `/colecao/feminina` e `/colecao/masculina`. Anterior e próxima, na página da peça, ficam dentro da coleção. No computador, as duas fotos ficam lado a lado; passar o mouse na Feminina faz a Masculina sair pela direita e abre 4 prévias no lugar dela; passar na Masculina faz o inverso, para a esquerda; tirar o mouse traz as duas de volta. No celular, sem mouse, as prévias surgem embaixo de cada foto conforme a rolagem (GSAP ScrollTrigger). O produto que já é capa aparece como quadrado colorido. Onde o texto abaixo disser o contrário, vale esta nota.

1. **Abertura.** Ocupa a tela. No computador, metade cor (nome, frase curta, preço, tamanhos, botão de WhatsApp, miniaturas) e metade foto. No celular, foto em cima e o resto embaixo.
   - Começa na Over Fé. Troca por miniatura, setas do teclado ou deslizando o dedo. Não troca sozinha **(minha escolha)**.
   - As 8 peças aparecem nas miniaturas; no celular a fileira rola para o lado.
2. **Coleção.** As 8 peças em grade, cada uma sobre a própria cor, com nome e preço. Clicar abre a página da peça. 4 colunas no computador, 2 no celular.
3. **Caimento.** Foto da Over Fé em tamanho grande com três informações: tecido, gola e modelagem, mais a tabela de medidas.
4. **Rodapé.** Diz claramente que é um projeto demonstrativo feito por Luccas Madia, com link para `https://www.luccasmadia.com.br`.

O menu tem Coleção, Caimento e "Sobre o projeto" (leva ao rodapé). No celular ele abre por um botão.

Saem "Nossa história", os três blocos de valores, o filtro de categoria e o link morto do Instagram.

## Página da peça

Mesma linguagem: a página abre na cor da peça. Uma foto grande, nome, preço, descrição, tamanhos, medidas e WhatsApp. No fim, links para a peça anterior e a próxima. Os endereços atuais (`/produto/camiseta-over-fe` etc.) continuam valendo. Peça inexistente mostra uma página de erro no mesmo estilo.

## Movimento

- Troca de peça (pedido do Lucca): o lado da cor avança sobre a foto até cobri-la, a peça e a cor trocam nesse intervalo, e ele recua. Cerca de 1,1 s. No celular, a cor sobe e desce.
- Da coleção para a página da peça: a cor da peça toma a tela.
- Trocas rápidas não podem empilhar animações: vale sempre a última escolha.
- Com "reduzir movimento" ligado no aparelho, tudo troca na hora.

## Pedido pelo WhatsApp

O número atual do código (`5511999999999`) é inventado e pode ser de outra pessoa. Passa a ser o número que já está público no portfólio do Lucca, e a mensagem deixa claro que é teste **(confirmado pelo Lucca)**:

> Olá! Estou vendo o site demonstrativo Divinity e testei o pedido: Camiseta Over Fé, tamanho M.

Assim, quem testa vira um contato para o Lucca.

## Fotos

- Usar as 8 fotos de produto que já estão em `public/images`. A abertura começa na Over Fé, que é lisa e a de melhor resolução.
- Definir o ponto de corte de cada foto para nunca cortar o rosto. As de 735 px de largura não ocupam mais que meia tela no computador.
- Remover `hero.webp`, que traz o endereço de outra loja escrito na imagem, os 6 arquivos vazios e as segundas fotos provisórias.
- Várias camisetas mostram nomes de outras marcas. O Lucca sabe e optou por manter. Cada foto fica num arquivo só, para trocar depois sem mexer no código.

As descrições das peças serão reescritas para combinar com o que aparece na foto.

## Técnica

- Continua Next.js 14 e Tailwind, com animações em CSS e GSAP ScrollTrigger só na vitrine das coleções e produtos em `data/products.ts`. Cada produto ganha `cor`, `corTexto` e o texto alternativo das fotos.
- As cores viram variáveis CSS (`--fundo`, `--texto`).
- Imagens passam a usar a otimização do Next (hoje está desligada).
- Trabalho na branch `redesign-cor-da-peca`; o site no ar só muda depois do ok do Lucca.

## Como saber que ficou pronto

- `npm run build` sem erros.
- Conferido em 375, 768 e 1440 px, com teclado e com "reduzir movimento".
- Contraste de 4,5:1 nas 8 combinações de cor.
- Nenhum link morto; o WhatsApp abre com a peça e o tamanho certos.
- Nenhum rosto cortado nos três tamanhos de tela.
- Lighthouse no celular: desempenho e acessibilidade de 90 ou mais **(minha escolha)**.

## Fica a critério de quem constrói

Espaçamentos, tamanhos de letra, curvas de animação, textos curtos e divisão dos componentes.
