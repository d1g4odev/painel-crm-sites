import { brl, brlCurto, mesAno, mesCurto } from "@/lib/format";

/**
 * Receita recebida por mês (barras). Uma série só: cor da marca, sem legenda (o título já diz o que é).
 * Cada barra tem área de toque maior que ela e dica com o valor exato; há uma tabela para leitores de tela.
 */
export function GraficoReceita({ meses, altura = 180 }: { meses: { mes: string; recebido_cents: number }[]; altura?: number }) {
  const max = Math.max(...meses.map((m) => m.recebido_cents), 1);
  const passo = escala(max);
  const topo = Math.ceil(max / passo) * passo;
  const linhas = [0, 0.5, 1].map((f) => Math.round(topo * f));
  const ultimo = meses.length - 1;

  return (
    <figure className="m-0">
      <div className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
        <div className="relative w-[50px] text-right text-[11px] text-ink-3" style={{ height: altura }} aria-hidden="true">
          {linhas.map((v) => (
            <span key={v} className="num absolute right-0 -translate-y-1/2 whitespace-nowrap" style={{ top: `${100 - (v / topo) * 100}%` }}>
              {v === 0 ? "0" : brlCurto(v)}
            </span>
          ))}
        </div>
        <div className="relative" style={{ height: altura }}>
          {linhas.map((v) => (
            <span key={v} aria-hidden="true" className={`absolute inset-x-0 border-t ${v === 0 ? "border-line-2" : "border-dashed border-line"}`} style={{ top: `${100 - (v / topo) * 100}%` }} />
          ))}
          <ol className="absolute inset-0 flex items-end gap-[2px]" aria-hidden="true">
            {meses.map((m, i) => {
              const h = m.recebido_cents > 0 ? Math.max(2, (m.recebido_cents / topo) * 100) : 0;
              return (
                <li key={m.mes} className="group relative flex h-full flex-1 items-end justify-center">
                  <span
                    className={`w-full max-w-[34px] rounded-t-[4px] transition-colors duration-150 ${i === ultimo ? "bg-bar-atual" : "bg-bar group-hover:bg-bar-atual"}`}
                    style={{ height: `${h}%` }}
                  />
                  <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[12px] text-bg shadow-[var(--shadow-pop)] group-hover:block">
                    <span className="capitalize">{mesAno(m.mes)}</span>: <span className="num font-medium">{brl(m.recebido_cents)}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
        <span />
        <div className="mt-2 flex gap-[2px] text-[11px] text-ink-3" aria-hidden="true">
          {meses.map((m, i) => (
            <span key={m.mes} className={`flex-1 text-center ${i % 2 === 1 && i !== ultimo ? "max-sm:invisible" : ""} ${i === ultimo ? "font-medium text-ink-2" : ""}`}>
              {mesCurto(m.mes)}
            </span>
          ))}
        </div>
      </div>
      <table className="sr-only">
        <caption>Receita recebida por mês</caption>
        <thead>
          <tr>
            <th>Mês</th>
            <th>Recebido</th>
          </tr>
        </thead>
        <tbody>
          {meses.map((m) => (
            <tr key={m.mes}>
              <td>{mesAno(m.mes)}</td>
              <td>{brl(m.recebido_cents)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Passo "redondo" para as linhas de grade (R$ 500, 1.000, 2.500...). */
function escala(maxCentavos: number) {
  const alvo = maxCentavos / 2;
  const base = 10 ** Math.floor(Math.log10(Math.max(alvo, 1)));
  for (const m of [1, 2, 2.5, 5, 10]) if (base * m >= alvo) return base * m;
  return base * 10;
}
