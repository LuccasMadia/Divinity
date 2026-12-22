const DESLIZE_MINIMO = 48;

export function proximoIndice(atual: number, passo: 1 | -1, total: number): number {
  return (atual + passo + total) % total;
}

/** 1 avança, -1 volta, 0 não é troca (toque curto ou rolagem da página). */
export function direcaoDoGesto(dx: number, dy: number): 1 | -1 | 0 {
  if (Math.abs(dx) < DESLIZE_MINIMO || Math.abs(dx) <= Math.abs(dy)) return 0;
  return dx < 0 ? 1 : -1;
}
