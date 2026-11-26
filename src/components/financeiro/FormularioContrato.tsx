"use client";
import { useState } from "react";
import { salvarContrato } from "@/lib/actions/financeiro";
import { centavosParaCampo, hojeISO } from "@/lib/format";
import type { Contrato } from "@/lib/types";
import { BotaoEnviar, CampoDinheiro, Formulario } from "../Formulario";
import { Campo } from "../ui";

export function FormularioContrato({ contrato, clientes, sites, clienteInicial }: { contrato?: Contrato; clientes: { id: string; name: string }[]; sites: { id: string; name: string; client_id: string }[]; clienteInicial?: string }) {
  const [cliente, setCliente] = useState(contrato?.client_id ?? clienteInicial ?? "");
  const doCliente = sites.filter((s) => s.client_id === cliente);
  return (
    <Formulario acao={salvarContrato.bind(null, contrato?.id ?? null)} className="card max-w-3xl p-5 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo rotulo="Cliente" nome="client_id">
          <select id="client_id" name="client_id" required value={cliente} onChange={(e) => setCliente(e.target.value)} className="input">
            <option value="" disabled>
              Escolha o cliente
            </option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Campo>
        <Campo rotulo="Site (opcional)" nome="site_id">
          <select id="site_id" name="site_id" defaultValue={contrato?.site_id ?? ""} className="input" disabled={!doCliente.length} key={cliente}>
            <option value="">{doCliente.length ? "Nenhum em especial" : "Cliente sem site cadastrado"}</option>
            {doCliente.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Campo>
        <Campo rotulo="Descrição" nome="description" dica="Aparece na mensagem de cobrança.">
          <input id="description" name="description" maxLength={120} defaultValue={contrato?.description ?? "Manutenção do site"} className="input" />
        </Campo>
        <Campo rotulo="Valor por mês" nome="amount">
          <CampoDinheiro name="amount" required defaultValue={centavosParaCampo(contrato?.amount_cents)} />
        </Campo>
        <Campo rotulo="Dia do vencimento" nome="due_day" dica="Dia 29, 30 ou 31 vira o último dia nos meses mais curtos.">
          <input id="due_day" name="due_day" type="number" min={1} max={31} required defaultValue={contrato?.due_day ?? 10} className="input num" inputMode="numeric" />
        </Campo>
        <Campo rotulo="Situação" nome="status" dica="Pausada ou encerrada não gera cobrança nova.">
          <select id="status" name="status" defaultValue={contrato?.status ?? "ativo"} className="input">
            <option value="ativo">Ativa</option>
            <option value="pausado">Pausada</option>
            <option value="encerrado">Encerrada</option>
          </select>
        </Campo>
        <Campo rotulo="Começa em" nome="starts_on">
          <input id="starts_on" name="starts_on" type="date" required defaultValue={contrato?.starts_on ?? hojeISO()} className="input" />
        </Campo>
        <Campo rotulo="Termina em (opcional)" nome="ends_on" dica="Em branco: sem data para acabar.">
          <input id="ends_on" name="ends_on" type="date" defaultValue={contrato?.ends_on ?? ""} className="input" />
        </Campo>
      </div>
      <p className="mt-5 rounded-[var(--radius)] bg-surface-2 px-3 py-2.5 text-[13.5px] text-ink-2">
        A cobrança de cada mês é criada sozinha (uma por mês, nunca repetida). A deste mês aparece assim que você salvar, se a mensalidade já tiver começado.
      </p>
      <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
        <BotaoEnviar>{contrato ? "Salvar alterações" : "Criar mensalidade"}</BotaoEnviar>
      </div>
    </Formulario>
  );
}
