import { alturaColuna, corColuna, grade, maiorTempo, type ColunaSite } from "./tipos";

/**
 * Versão estática da "Saúde dos sites": colunas em perspectiva isométrica, desenhadas em SVG no servidor.
 * Aparece na prévia, sem WebGL, com "reduzir movimento" e enquanto a cena 3D carrega.
 */
export function CidadeIsometrica({ colunas }: { colunas: ColunaSite[] }) {
  const { lado, pos } = grade(colunas.length);
  const maxMs = maiorTempo(colunas);
  const L = 34; // meia largura do losango
  const A = 17; // meia altura do losango
  const H = 120; // altura máxima da coluna
  const W = lado * L * 2 + 40;
  const ALT = lado * A * 2 + H + 40;
  const ox = W / 2;
  const oy = H + 24;
  // desenha de trás para frente
  const ordem = colunas.map((c, i) => ({ c, ...pos(i) })).sort((a, b) => a.col + a.lin - (b.col + b.lin));
  return (
    <svg viewBox={`0 0 ${W} ${ALT}`} className="mx-auto block h-full max-h-[320px] w-full" role="img" aria-label="Colunas dos sites: altura é o tempo de resposta, cor é o status">
      {/* chão */}
      {Array.from({ length: lado }).flatMap((_, lin) =>
        Array.from({ length: lado }).map((__, col) => {
          const x = ox + (col - lin) * L;
          const y = oy + (col + lin) * A;
          return <polygon key={`p${col}-${lin}`} points={`${x},${y} ${x + L},${y + A} ${x},${y + 2 * A} ${x - L},${y + A}`} fill="var(--surface-2)" stroke="var(--line)" strokeWidth="1" />;
        }),
      )}
      {ordem.map(({ c, col, lin }) => {
        const h = alturaColuna(c, maxMs) * H;
        const x = ox + (col - lin) * L;
        const y = oy + (col + lin) * A + A; // centro do losango
        const l = L * 0.58;
        const a = A * 0.58;
        const cor = corColuna(c);
        return (
          <g key={c.id}>
            <title>{`${c.nome} (${c.cliente}): ${c.status === "down" ? "fora do ar" : c.ms != null ? `${c.ms} ms` : "sem checagem"}`}</title>
            <polygon points={`${x - l},${y} ${x},${y + a} ${x},${y + a - h} ${x - l},${y - h}`} fill={cor} opacity="0.78" />
            <polygon points={`${x + l},${y} ${x},${y + a} ${x},${y + a - h} ${x + l},${y - h}`} fill={cor} opacity="0.58" />
            <polygon points={`${x},${y - a - h} ${x + l},${y - h} ${x},${y + a - h} ${x - l},${y - h}`} fill={cor} />
          </g>
        );
      })}
    </svg>
  );
}
