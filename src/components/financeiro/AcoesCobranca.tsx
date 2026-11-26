"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { cancelarCobranca, desfazerPagamento, marcarPago } from "@/lib/actions/financeiro";
import { FORMAS } from "@/lib/types";
import { BotaoEnviar, Mensagem, type Resposta } from "../Formulario";
import { Icone, IconeWhatsApp } from "../Icone";

/** Botões de uma cobrança. "Marcar como pago" abre no próprio lugar, sem janela por cima. */
export function AcoesCobranca({ id, situacao, linkWhatsApp, hoje, className = "w-full" }: { id: string; situacao: "pendente" | "atrasado" | "pago" | "cancelada"; linkWhatsApp: string | null; hoje: string; className?: string }) {
  const [aberto, setAberto] = useState<"pagar" | "mais" | null>(null);
  const [respPago, pagar] = useActionState(marcarPago.bind(null, id), undefined);
  const [respOutro, outra] = useActionState(async (_: Resposta, fd: FormData) => {
    const op = fd.get("op");
    if (op === "desfazer") return desfazerPagamento(id);
    if (op === "cancelar") return cancelarCobranca(id);
  }, undefined);

  const aberta = situacao === "pendente" || situacao === "atrasado";

  return (
    <div className={className}>
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
        {aberta && linkWhatsApp && (
          <a href={linkWhatsApp} target="_blank" rel="noopener noreferrer" className={`btn btn-sm ${situacao === "atrasado" ? "btn-whatsapp" : "btn-secondary"}`}>
            <IconeWhatsApp className="size-4" />
            Cobrar
          </a>
        )}
        {aberta && (
          <button type="button" onClick={() => setAberto(aberto === "pagar" ? null : "pagar")} aria-expanded={aberto === "pagar"} className="btn btn-secondary btn-sm">
            <Icone nome="check" className="size-4" />
            Recebi
          </button>
        )}
        <button type="button" onClick={() => setAberto(aberto === "mais" ? null : "mais")} aria-expanded={aberto === "mais"} className="btn btn-ghost btn-sm btn-icon" title="Mais opções">
          <Icone nome="pontos" className="size-4" />
          <span className="sr-only">Mais opções</span>
        </button>
      </div>

      {aberto === "pagar" && aberta && (
        <form action={pagar} className="aparece mt-3 grid basis-full gap-3 rounded-[var(--radius)] bg-surface-2 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div>
            <label htmlFor={`pg-${id}`} className="label">
              Data do pagamento
            </label>
            <input id={`pg-${id}`} name="paid_at" type="date" defaultValue={hoje} max={hoje} required className="input" />
          </div>
          <div>
            <label htmlFor={`fm-${id}`} className="label">
              Forma
            </label>
            <select id={`fm-${id}`} name="payment_method" defaultValue="pix" className="input">
              {FORMAS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.nome}
                </option>
              ))}
            </select>
          </div>
          <BotaoEnviar pendente="Salvando...">Confirmar</BotaoEnviar>
          {respPago?.erro && (
            <div className="sm:col-span-3">
              <Mensagem resposta={respPago} />
            </div>
          )}
        </form>
      )}

      {aberto === "mais" && (
        <form action={outra} className="aparece mt-3 flex basis-full flex-wrap justify-end gap-2 rounded-[var(--radius)] bg-surface-2 p-2">
          {situacao === "pago" && (
            <BotaoEnviar name="op" value="desfazer" tipo="secondary" className="btn-sm" pendente="...">
              Desfazer pagamento
            </BotaoEnviar>
          )}
          {situacao === "cancelada" && (
            <BotaoEnviar name="op" value="desfazer" tipo="secondary" className="btn-sm" pendente="...">
              Reabrir cobrança
            </BotaoEnviar>
          )}
          {aberta && (
            <BotaoEnviar name="op" value="cancelar" tipo="secondary" className="btn-sm" pendente="...">
              Cancelar cobrança
            </BotaoEnviar>
          )}
          <Link href={`/financeiro/cobranca/${id}`} className="btn btn-ghost btn-sm">
            <Icone nome="editar" className="size-4" />
            Editar
          </Link>
        </form>
      )}
      {respOutro && <div className="mt-2 basis-full">{respOutro.erro && <Mensagem resposta={respOutro} />}</div>}
    </div>
  );
}
