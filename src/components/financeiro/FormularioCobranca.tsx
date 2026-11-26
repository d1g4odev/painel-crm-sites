"use client";
import { useState } from "react";
import { salvarCobranca } from "@/lib/actions/financeiro";
import { centavosParaCampo, hojeISO, somarDias } from "@/lib/format";
import { FORMAS, type Cobranca } from "@/lib/types";
import { BotaoEnviar, CampoDinheiro, Formulario } from "../Formulario";
import { Campo } from "../ui";

export function FormularioCobranca({ cobranca, clientes, sites, clienteInicial }: { cobranca?: Cobranca; clientes: { id: string; name: string }[]; sites: { id: string; name: string; client_id: string }[]; clienteInicial?: string }) {
  const [cliente, setCliente] = useState(cobranca?.client_id ?? clienteInicial ?? "");
  const [jaPago, setJaPago] = useState(false);
  const doCliente = sites.filter((s) => s.client_id === cliente);
  const mensalidade = cobranca?.kind === "mensalidade";
  return (
    <Formulario acao={salvarCobranca.bind(null, cobranca?.id ?? null)} className="card max-w-3xl p-5 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo rotulo="Cliente" nome="client_id">
          <select id="client_id" name="client_id" required value={cliente} onChange={(e) => setCliente(e.target.value)} className="input" disabled={mensalidade}>
            <option value="" disabled>
              Escolha o cliente
            </option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {mensalidade && <input type="hidden" name="client_id" value={cliente} />}
        </Campo>
        <Campo rotulo="Tipo" nome="kind">
          {mensalidade ? (
            <>
              <input className="input" value="Mensalidade" readOnly />
              <input type="hidden" name="kind" value="mensalidade" />
            </>
          ) : (
            <select id="kind" name="kind" defaultValue={cobranca?.kind ?? "avulsa"} className="input">
              <option value="avulsa">Avulsa (extra, ajuste, renovação)</option>
              <option value="implantacao">Implantação (criação do site)</option>
            </select>
          )}
        </Campo>
        <Campo rotulo="Descrição" nome="description" className="sm:col-span-2">
          <input id="description" name="description" required maxLength={120} defaultValue={cobranca?.description} className="input" placeholder="Ex.: Página nova de serviços" />
        </Campo>
        <Campo rotulo="Valor" nome="amount">
          <CampoDinheiro name="amount" required defaultValue={centavosParaCampo(cobranca?.amount_cents)} />
        </Campo>
        <Campo rotulo="Vencimento" nome="due_date">
          <input id="due_date" name="due_date" type="date" required defaultValue={cobranca?.due_date ?? somarDias(hojeISO(), 7)} className="input" />
        </Campo>
        <Campo rotulo="Site (opcional)" nome="site_id">
          <select id="site_id" name="site_id" defaultValue={cobranca?.site_id ?? ""} className="input" key={cliente}>
            <option value="">Nenhum em especial</option>
            {doCliente.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Campo>
        <Campo rotulo="Observação (opcional)" nome="notes">
          <input id="notes" name="notes" maxLength={1000} defaultValue={cobranca?.notes} className="input" />
        </Campo>
        {!cobranca && (
          <div className="sm:col-span-2">
            <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-[14px]">
              <input type="checkbox" name="ja_pago" className="check" checked={jaPago} onChange={(e) => setJaPago(e.target.checked)} />
              Já recebi este valor
            </label>
            {jaPago && (
              <div className="aparece mt-3 grid gap-4 rounded-[var(--radius)] bg-surface-2 p-3 sm:grid-cols-2">
                <Campo rotulo="Data do pagamento" nome="paid_at">
                  <input id="paid_at" name="paid_at" type="date" defaultValue={hojeISO()} max={hojeISO()} className="input" />
                </Campo>
                <Campo rotulo="Forma" nome="payment_method">
                  <select id="payment_method" name="payment_method" defaultValue="pix" className="input">
                    {FORMAS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.nome}
                      </option>
                    ))}
                  </select>
                </Campo>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
        <BotaoEnviar>{cobranca ? "Salvar alterações" : "Criar cobrança"}</BotaoEnviar>
      </div>
    </Formulario>
  );
}
