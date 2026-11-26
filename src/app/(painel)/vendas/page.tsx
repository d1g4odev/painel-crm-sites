import { Icone } from "@/components/Icone";
import { LinkBotao, Vazio } from "@/components/ui";
import { Quadro } from "@/components/vendas/Quadro";
import { brlRedondo, hojeISO, plural } from "@/lib/format";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import type { Lead } from "@/lib/types";

export const metadata = { title: "Vendas" };

export default async function VendasPage() {
  const { supabase } = await requireAdmin();
  const hoje = hojeISO();
  const { data } = await supabase.from("leads").select("*").order("next_follow_up", { ascending: true, nullsFirst: false }).order("created_at", { ascending: false });
  const leads = (data ?? []) as Lead[];
  const abertos = leads.filter((l) => ["novo", "conversa", "proposta"].includes(l.stage));
  const fechados = leads.filter((l) => l.stage === "fechado").length;
  const perdidos = leads.filter((l) => l.stage === "perdido").length;
  const taxa = fechados + perdidos ? Math.round((fechados / (fechados + perdidos)) * 100) : null;

  return (
    <>
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-8">
        <div>
          <h1 className="text-[26px] font-semibold tracking-[-0.02em] lg:text-[28px]">Vendas</h1>
          <p className="mt-1 text-[14.5px] text-ink-2">
            {leads.length
              ? `${plural(abertos.length, "negociação aberta", "negociações abertas")}, ${brlRedondo(abertos.reduce((t, l) => t + l.value_cents, 0))} em propostas${taxa != null ? ` · ${taxa}% das decididas viraram venda` : ""}.`
              : "Acompanhe cada contato até virar cliente."}
          </p>
        </div>
        <LinkBotao href="/vendas/novo" tipo="primary">
          <Icone nome="mais" />
          Novo contato
        </LinkBotao>
      </header>
      {leads.length === 0 ? (
        <div className="card">
          <Vazio icone="aperto-de-mao" titulo="Seu funil está vazio" texto="Cadastre quem pediu orçamento. Marque a data de retorno e o painel lembra você. Quando fechar, transforme em cliente com um clique." acao={<LinkBotao href="/vendas/novo" tipo="primary">Adicionar primeiro contato</LinkBotao>} />
        </div>
      ) : (
        <Quadro leads={leads} hoje={hoje} />
      )}
    </>
  );
}
