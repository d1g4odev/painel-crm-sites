/** Dados de cada coluna da visualização "Saúde dos sites". */
export type ColunaSite = { id: string; nome: string; cliente: string; status: "up" | "down" | null; ms: number | null; uptime30: number | null };

/** Altura de 0 a 1: o site mais lento da lista fica com a coluna mais alta. Fora do ar fica baixinho e vermelho. */
export const alturaColuna = (c: ColunaSite, maxMs: number) => (c.status === "down" ? 0.16 : c.ms == null ? 0.08 : Math.min(1, 0.2 + (c.ms / Math.max(maxMs, 1)) * 0.8));
export const maiorTempo = (colunas: ColunaSite[]) => Math.max(...colunas.map((c) => c.ms ?? 0), 300);

/** Cores fixas da cena (a cor de status do tema não é lida pelo WebGL). */
export const COR_STATUS = { up: "#2fb673", down: "#ec4f4f", nenhum: "#8b909a" } as const;
export const corColuna = (c: ColunaSite) => (c.status === "up" ? COR_STATUS.up : c.status === "down" ? COR_STATUS.down : COR_STATUS.nenhum);

/** Distribui as colunas numa grade quadrada. */
export function grade(n: number) {
  const lado = Math.max(1, Math.ceil(Math.sqrt(n)));
  return { lado, pos: (i: number) => ({ col: i % lado, lin: Math.floor(i / lado) }) };
}
