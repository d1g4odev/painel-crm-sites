"use client";
/**
 * Configurações > Conectar ao Claude / ChatGPT / Cursor (MCP).
 * Cada conexão tem um código próprio (só o hash fica no banco). Ele aparece uma vez e pode ser revogado.
 * Pelo conector a IA só LÊ: nada é alterado no painel.
 */
import { useActionState, useEffect, useState } from "react";
import { criarTokenMCP, revogarTokenMCP } from "@/lib/actions/ia";
import { dataHora } from "@/lib/format";
import { BotaoConfirmar, BotaoEnviar, Mensagem } from "../Formulario";
import { Icone } from "../Icone";
import { avisar } from "../Avisos";

export type TokenMCP = { id: string; nome: string; last4: string; created_at: string; last_used_at: string | null };

const APPS = ["Claude", "Claude Code", "ChatGPT", "Cursor"] as const;

function Copiar({ texto, rotulo = "Copiar" }: { texto: string; rotulo?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-secondary btn-sm shrink-0"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setOk(true);
          setTimeout(() => setOk(false), 1600);
        } catch {
          avisar("Não deu para copiar. Selecione o texto e copie manualmente.");
        }
      }}
    >
      <Icone nome={ok ? "check" : "copiar"} className="size-4" animado={false} />
      {ok ? "Copiado" : rotulo}
    </button>
  );
}

function Codigo({ texto }: { texto: string }) {
  return (
    <div className="flex items-start gap-2 rounded-[10px] bg-surface-2 p-2 ring-1 ring-inset ring-line">
      <code className="min-w-0 flex-1 whitespace-pre-wrap break-all px-1.5 py-1 font-mono text-[12.5px] leading-relaxed text-ink">{texto}</code>
      <Copiar texto={texto} />
    </div>
  );
}

export function ConfigConector({ tokens, demo }: { tokens: TokenMCP[]; demo: boolean }) {
  const [site, setSite] = useState("https://seu-painel.vercel.app");
  const [app, setApp] = useState<(typeof APPS)[number]>("Claude");
  const [resposta, criar] = useActionState(criarTokenMCP, undefined);
  useEffect(() => {
    const t = setTimeout(() => setSite(window.location.origin), 0);
    return () => clearTimeout(t);
  }, []);

  const token = resposta?.token ?? "SEU_CODIGO";
  const url = `${site}/api/mcp/${token}`;
  const instrucoes: Record<(typeof APPS)[number], { passos: string[]; codigo: string }> = {
    Claude: {
      passos: ["No Claude (site ou app), abra Configurações > Conectores.", "Clique em \"Adicionar conector personalizado\".", "Dê um nome (ex.: Meu painel) e cole a URL abaixo."],
      codigo: url,
    },
    "Claude Code": {
      passos: ["No terminal, rode o comando abaixo uma vez.", "Depois é só perguntar no Claude Code: \"quem está me devendo?\""],
      codigo: `claude mcp add --transport http painel ${site}/api/mcp --header "Authorization: Bearer ${token}"`,
    },
    ChatGPT: {
      passos: ["No ChatGPT, abra Configurações > Aplicativos e conectores > Avançado e ligue o modo desenvolvedor.", "Volte em Conectores, clique em Criar e cole a URL abaixo.", "Em autenticação, escolha \"Nenhuma\" (o código já vai na URL)."],
      codigo: url,
    },
    Cursor: {
      passos: ["No Cursor, abra Settings > MCP > Add new MCP server (ou edite o arquivo .cursor/mcp.json).", "Cole o trecho abaixo."],
      codigo: JSON.stringify({ mcpServers: { painel: { url: `${site}/api/mcp`, headers: { Authorization: `Bearer ${token}` } } } }, null, 2),
    },
  };

  return (
    <section id="conector" className="card scroll-mt-24 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-surface-2 text-ink-2 ring-1 ring-inset ring-line">
          <Icone nome="plugue" className="size-5" animado={false} />
        </span>
        <div>
          <h2 className="text-[16px] font-semibold">Conectar ao Claude, ChatGPT ou Cursor</h2>
          <p className="mt-1 text-[14px] text-ink-2">Pergunte sobre o seu painel direto do app de IA que você já usa. A conexão só lê os dados: nada é alterado por lá.</p>
        </div>
      </div>

      {demo ? (
        <p className="mt-5 rounded-[12px] bg-warn-bg px-4 py-3 text-[14px] text-warn">Na demonstração não dá para criar conexões, porque os dados são de todos os visitantes. No seu painel, é um clique aqui.</p>
      ) : (
        <form action={criar} className="mt-5 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="mcp-nome" className="sr-only">
            Nome da conexão
          </label>
          <input id="mcp-nome" name="nome" maxLength={60} placeholder="Nome da conexão (ex.: Claude do notebook)" className="input flex-1" />
          <BotaoEnviar pendente="Criando...">Criar conexão</BotaoEnviar>
        </form>
      )}

      {resposta?.token && (
        <div className="aparece mt-4 space-y-2 rounded-[12px] border border-good/30 bg-good-bg p-3.5">
          <p className="text-[13.5px] font-medium text-good">Copie agora: este código não aparece de novo.</p>
          <Codigo texto={resposta.token} />
        </div>
      )}
      {resposta?.erro && (
        <div className="mt-4">
          <Mensagem resposta={resposta} />
        </div>
      )}

      {tokens.length > 0 && (
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {tokens.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium">{t.nome}</p>
                <p className="text-[12.5px] text-ink-3">
                  <span className="font-mono">pcrm_••••{t.last4}</span> · {t.last_used_at ? `usada em ${dataHora(t.last_used_at)}` : "ainda não usada"}
                </p>
              </div>
              <BotaoConfirmar acao={() => revogarTokenMCP(t.id)} texto="Revogar" icone="x" pergunta="Revogar? O app conectado perde o acesso na hora." confirmar="Revogar" />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6">
        <p className="label">Como conectar</p>
        <div role="tablist" aria-label="Aplicativo" className="flex flex-wrap gap-1.5">
          {APPS.map((a) => (
            <button
              key={a}
              type="button"
              role="tab"
              aria-selected={app === a}
              onClick={() => setApp(a)}
              className={`rounded-full px-3 py-1.5 text-[13px] font-medium ring-1 ring-inset transition-colors ${app === a ? "bg-ink text-bg ring-ink" : "bg-surface text-ink-2 ring-line hover:ring-line-2"}`}
            >
              {a}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="mt-3 space-y-3">
          <ol className="list-decimal space-y-1 pl-5 text-[14px] text-ink-2">
            {instrucoes[app].passos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
          <Codigo texto={instrucoes[app].codigo} />
          {!resposta?.token && <p className="text-[12.5px] text-ink-3">Troque SEU_CODIGO pelo código da conexão que você criar acima.</p>}
          <p className="text-[12.5px] text-ink-3">Guarde o código como uma senha: quem tiver ele consegue ler os dados do painel. Se vazar, revogue aqui.</p>
        </div>
      </div>
    </section>
  );
}
