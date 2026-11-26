import Link from "next/link";
import { Icone } from "@/components/Icone";
import { Abas, Avatar, Cabecalho, LinkBotao, Selo, Vazio } from "@/components/ui";
import { brl, hojeISO, telefone } from "@/lib/format";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import type { ClienteStatus } from "@/lib/types";

export const metadata = { title: "Clientes" };

type Linha = {
  id: string;
  name: string;
  company: string;
  whatsapp: string;
  photo_url: string | null;
  status: ClienteStatus;
  sites: { id: string; last_status: string | null; monitor: boolean }[];
  contracts: { amount_cents: number; status: string }[];
  charges: { amount_cents: number; due_date: string; status: string }[];
};

const STATUS_TOM = { ativo: "bom", pausado: "atencao", cancelado: "neutro" } as const;
const STATUS_NOME = { ativo: "Ativo", pausado: "Pausado", cancelado: "Cancelado" };

export default async function ClientesPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const { supabase } = await requireAdmin();
  const { q = "", status = "todos" } = await searchParams;
  const hoje = hojeISO();

  const { data } = await supabase
    .from("clients")
    .select("id, name, company, whatsapp, photo_url, status, sites(id, last_status, monitor), contracts(amount_cents, status), charges(amount_cents, due_date, status)")
    .order("name");
  const todos = (data ?? []) as unknown as Linha[];
  const termo = q.trim().toLowerCase();
  const lista = todos.filter((c) => (status === "todos" || c.status === status) && (!termo || `${c.name} ${c.company} ${c.whatsapp}`.toLowerCase().includes(termo)));
  const conta = (s: string) => todos.filter((c) => c.status === s).length;
  const href = (s: string) => `/clientes?${new URLSearchParams({ ...(q ? { q } : {}), ...(s !== "todos" ? { status: s } : {}) })}`;

  return (
    <>
      <Cabecalho
        titulo="Clientes"
        descricao="Quem você atende, os sites de cada um e como está o pagamento."
        acoes={
          <LinkBotao href="/clientes/novo" tipo="primary">
            <Icone nome="mais" />
            Novo cliente
          </LinkBotao>
        }
      />

      {todos.length === 0 ? (
        <div className="card">
          <Vazio
            icone="clientes"
            titulo="Nenhum cliente ainda"
            texto="Cadastre o primeiro cliente. Depois você liga a ele o site, a mensalidade e as cobranças."
            acao={
              <LinkBotao href="/clientes/novo" tipo="primary">
                Cadastrar cliente
              </LinkBotao>
            }
          />
        </div>
      ) : (
        <>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Abas
              rotulo="Filtrar por situação"
              itens={[
                { href: href("todos"), nome: "Todos", n: todos.length, ativo: status === "todos" },
                { href: href("ativo"), nome: "Ativos", n: conta("ativo"), ativo: status === "ativo" },
                { href: href("pausado"), nome: "Pausados", n: conta("pausado"), ativo: status === "pausado" },
                { href: href("cancelado"), nome: "Cancelados", n: conta("cancelado"), ativo: status === "cancelado" },
              ]}
            />
            <form role="search" className="relative sm:w-72">
              {status !== "todos" && <input type="hidden" name="status" value={status} />}
              <Icone nome="busca" className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-ink-3" />
              <input name="q" defaultValue={q} placeholder="Buscar por nome, empresa ou telefone" aria-label="Buscar clientes" className="input pl-10" type="search" />
            </form>
          </div>

          {lista.length === 0 ? (
            <div className="card">
              <Vazio compacto icone="lupa" titulo="Nada encontrado" texto={`Nenhum cliente com "${q}" nesta lista.`} acao={<LinkBotao href="/clientes">Limpar busca</LinkBotao>} />
            </div>
          ) : (
            <div className="card overflow-hidden">
              <div className="hidden grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)_120px] gap-4 border-b border-line bg-surface-2 px-5 py-2.5 text-[12.5px] font-medium text-ink-3 md:grid">
                <span>Cliente</span>
                <span>Sites</span>
                <span className="text-right">Mensalidade</span>
                <span>Pagamento</span>
                <span>Situação</span>
              </div>
              <ul className="divide-line">
                {lista.map((c) => {
                  const mensal = c.contracts.filter((k) => k.status === "ativo").reduce((t, k) => t + k.amount_cents, 0);
                  const atraso = c.charges.filter((k) => k.status === "pendente" && k.due_date < hoje);
                  const fora = c.sites.filter((s) => s.monitor && s.last_status === "down").length;
                  return (
                    <li key={c.id}>
                      <Link href={`/clientes/${c.id}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-3.5 transition-colors duration-150 hover:bg-surface-2 sm:px-5 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)_120px]">
                        <span className="flex min-w-0 items-center gap-3">
                          <Avatar nome={c.name} foto={c.photo_url} tamanho={40} />
                          <span className="min-w-0">
                            <span className="block truncate font-medium">{c.name}</span>
                            <span className="block truncate text-[13px] text-ink-3">{c.company || telefone(c.whatsapp) || "Sem empresa"}</span>
                          </span>
                        </span>
                        <span className="hidden text-[14px] text-ink-2 md:block">
                          {c.sites.length === 0 ? "Nenhum" : `${c.sites.length} ${c.sites.length === 1 ? "site" : "sites"}`}
                          {fora > 0 && <span className="ml-1.5 text-bad">· {fora} fora</span>}
                        </span>
                        <span className="num hidden text-right text-[14px] md:block">{mensal ? brl(mensal) : <span className="text-ink-3">sem</span>}</span>
                        <span className="col-span-2 flex flex-wrap items-center gap-2 pl-[52px] md:col-span-1 md:pl-0">
                          {atraso.length > 0 ? <Selo tom="ruim">{brl(atraso.reduce((t, k) => t + k.amount_cents, 0))} atrasado</Selo> : c.charges.length ? <Selo tom="bom">Em dia</Selo> : <span className="text-[13px] text-ink-3">Sem cobranças</span>}
                          <span className="md:hidden">
                            <Selo tom={STATUS_TOM[c.status]}>{STATUS_NOME[c.status]}</Selo>
                          </span>
                          {mensal > 0 && <span className="num text-[13px] text-ink-3 md:hidden">{brl(mensal)}/mês</span>}
                        </span>
                        <span className="hidden md:block">
                          <Selo tom={STATUS_TOM[c.status]}>{STATUS_NOME[c.status]}</Selo>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </>
      )}
    </>
  );
}
