export interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface Size {
  width: number;
  height: number;
}

const GAP = 16;

/**
 * Onde colocar o balão sem cobrir o destaque: ao lado, embaixo ou em cima.
 * Sem espaço em nenhum lado, "compact": uma faixa fina no topo, longe dos botões.
 */
export function placeCard(
  box: Box,
  viewport: Size,
  card: Size,
): { top: number; left: number } | "compact" {
  const top = Math.max(GAP, Math.min(box.top, viewport.height - card.height - GAP));
  const left = Math.max(GAP, Math.min(box.left, viewport.width - card.width - GAP));
  const bottom = box.top + box.height;

  if (viewport.width - (box.left + box.width) >= card.width + GAP * 2) {
    return { top, left: box.left + box.width + GAP };
  }
  if (box.left >= card.width + GAP * 2) return { top, left: box.left - card.width - GAP };
  if (viewport.height - bottom >= card.height + GAP * 2) return { top: bottom + GAP, left };
  if (box.top >= card.height + GAP * 2) return { top: box.top - card.height - GAP, left };
  return "compact";
}
