"use client";
/**
 * Assistente do painel ("Painel inteligente"). Abre como gaveta à direita no computador e tela cheia no celular.
 * A conversa fica só nesta sessão do navegador. A IA lê os dados pelas ferramentas do servidor e nunca grava
 * sozinha: pagamentos e cobranças viram cartões que você confirma.
 */
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { confirmarCobrancaIA, confirmarPagamentoIA } from "@/lib/actions/ia";
import { brl, dataCurta } from "@/lib/format";
import { EXEMPLOS, type ParteExemplo } from "@/lib/ia/exemplos";
import { PROVEDORES, modeloPadrao, provedorValido, type Provedor } from "@/lib/ia/provedores";
import { FORMAS } from "@/lib/types";
import { avisar } from "../Avisos";
import { Icone, IconeWhatsApp } from "../Icone";
import { Markdown } from "./Markdown";

const ROTULOS: Record<string, string> = {
  resumo_do_mes: "consultou o resumo do mês",
  listar_cobrancas: "consultou cobranças",
  listar_clientes: "consultou clientes",
  detalhe_cliente: "abriu a ficha do cliente",
  listar_sites: "consultou os sites",
  incidentes: "consultou quedas dos sites",
  funil: "consultou o funil de vendas",
  mrr_historico: "consultou a evolução do MRR",
  propor_cobranca_whatsapp: "preparou uma cobrança",
  propor_marcar_pago: "preparou um pagamento",
  propor_nova_cobranca: "preparou uma cobrança nova",
};

const SUGESTOES = ["Quem está me devendo agora?", "Algum site fora do ar?", "Me dá um resumo do mês", "Quem preciso chamar esta semana no funil?"];

type ChaveDemo = { provedor: Provedor; modelo: string; chave: string };
const CHAVE_SESSAO = "ia-chave-demo";

function lerChaveDemo(): ChaveDemo | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(CHAVE_SESSAO) ?? "null");
    return v && provedorValido(v.provedor) && v.chave ? v : null;
  } catch {
    return null;
  }
}

export function Assistente({ demo, configurado, provedorNome, abrirAoMontar, perguntaInicial }: { demo: boolean; configurado: boolean; provedorNome: string; abrirAoMontar?: boolean; perguntaInicial?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const fim = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const [texto, setTexto] = useState(perguntaInicial ?? "");
  const [chaveDemo, setChaveDemo] = useState<ChaveDemo | null>(null);
  const [exemplo, setExemplo] = useState<number | null>(null);
  const [transporte] = useState(
    () =>
      new DefaultChatTransport({
        api: "/api/ia/chat",
        // demonstração: a chave do visitante vai só nesta requisição (HTTPS), nunca é guardada no servidor
        headers: (): Record<string, string> => {
          const c = demo ? lerChaveDemo() : null;
          return c ? { "x-ia-provedor": c.provedor, "x-ia-modelo": c.modelo, "x-ia-chave": c.chave } : {};
        },
      }),
  );
  const { messages, sendMessage, status, stop, error, setMessages } = useChat({ transport: transporte });

  useEffect(() => {
    if (abrirAoMontar && ref.current && !ref.current.open) ref.current.showModal();
    // só na primeira montagem: quem abre depois são os eventos abaixo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setChaveDemo(demo ? lerChaveDemo() : null), 0);
    const abrir = (e: Event) => {
      const d = ref.current;
      if (d && !d.open) d.showModal();
      const p = (e as CustomEvent<string | undefined>).detail;
      if (p) setTexto(p);
    };
    const atalho = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        const d = ref.current;
        if (d?.open) d.close();
        else d?.showModal();
      }
    };
    window.addEventListener("abrir-assistente", abrir);
    window.addEventListener("keydown", atalho);
    return () => {
      clearTimeout(t);
      window.removeEventListener("abrir-assistente", abrir);
      window.removeEventListener("keydown", atalho);
    };
  }, [demo]);

  useEffect(() => {
    fim.current?.scrollIntoView({ block: "end", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [messages]);

  // exemplo pronto abre do começo
  useEffect(() => {
    if (exemplo != null) lista.current?.scrollTo({ top: 0 });
  }, [exemplo]);

  const pode = demo ? !!chaveDemo : configurado;
  const ocupado = status === "submitted" || status === "streaming";

  const enviar = (t: string) => {
    const v = t.trim();
    if (!v || ocupado) return;
    if (!pode) return avisar(demo ? "Coloque a sua chave de IA logo abaixo para conversar de verdade." : "Configure a sua chave em Configurações > Inteligência artificial.");
    setExemplo(null);
    sendMessage({ text: v.slice(0, 2000) });
    setTexto("");
  };

  return (
    <dialog ref={ref} className="assistente" aria-labelledby="ia-titulo" onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
      <div className="flex h-full flex-col">
        {/* topo */}
        <header className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="grid size-9 place-items-center rounded-[10px] bg-primary-soft-2 text-primary-text">
            <Icone nome="brilho" className="size-5" animado={false} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="ia-titulo" className="text-[15px] font-semibold">
              Assistente
            </h2>
            <p className="truncate text-[12px] text-ink-3">{demo ? (chaveDemo ? `${PROVEDORES.find((p) => p.id === chaveDemo.provedor)?.nome} · ${chaveDemo.modelo}` : "Exemplos prontos ou a sua chave") : configurado ? provedorNome : "Sem chave configurada"}</p>
          </div>
          {messages.length > 0 && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setMessages([])}>
              Nova conversa
            </button>
          )}
          <button type="button" className="btn btn-ghost btn-icon btn-sm" aria-label="Fechar assistente" onClick={() => ref.current?.close()}>
            <Icone nome="x" className="size-4" />
          </button>
        </header>

        {/* conversa */}
        <div ref={lista} className="min-h-0 flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
          {messages.length === 0 && exemplo == null && (
            <div className="aparece">
              <p className="text-[17px] font-semibold tracking-[-0.01em]">Pergunte sobre o seu negócio.</p>
              <p className="mt-1 text-[14px] text-ink-2">Eu consulto clientes, cobranças, sites e o funil. Nada é alterado sem você confirmar.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SUGESTOES.map((s) => (
                  <button key={s} type="button" onClick={() => enviar(s)} className="rounded-full bg-surface-2 px-3 py-2 text-left text-[13px] text-ink ring-1 ring-inset ring-line transition-colors hover:bg-primary-soft">
                    {s}
                  </button>
                ))}
              </div>
              {demo && (
                <div className="mt-6">
                  <p className="text-[13px] font-medium text-ink-2">Veja conversas de exemplo (sem chave)</p>
                  <div className="mt-2 grid gap-2">
                    {EXEMPLOS.map((ex, i) => (
                      <button key={ex.titulo} type="button" onClick={() => setExemplo(i)} className="flex items-center justify-between rounded-[12px] border border-line bg-surface px-3 py-3 text-left text-[14px] font-medium hover:border-line-2">
                        {ex.titulo}
                        <Icone nome="seta" className="size-4 text-ink-3" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {!demo && !configurado && (
                <div className="mt-6 rounded-[12px] bg-primary-soft p-4 text-[14px] text-ink-2">
                  Para conversar, coloque a chave da sua conta de IA (Claude, ChatGPT, Gemini, DeepSeek ou OpenRouter).
                  <Link href="/configuracoes#ia" onClick={() => ref.current?.close()} className="btn btn-primary btn-sm mt-3 w-full">
                    Configurar agora
                  </Link>
                </div>
              )}
            </div>
          )}

          {exemplo != null && (
            <div className="space-y-4">
              <p className="rounded-[10px] bg-warn-bg px-3 py-2 text-[12.5px] text-warn">Exemplo pronto: nenhuma IA foi chamada.</p>
              {EXEMPLOS[exemplo].mensagens.map((m, i) => (
                <Bolha key={i} papel={m.papel}>
                  {m.partes.map((p, j) => (
                    <ParteEx key={j} p={p} />
                  ))}
                </Bolha>
              ))}
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setExemplo(null)}>
                <Icone nome="voltar" className="size-4" />
                Voltar
              </button>
            </div>
          )}

          <div className="space-y-4">
            {messages.map((m) => (
              <Mensagem key={m.id} m={m} />
            ))}
            {status === "submitted" && (
              <div className="flex items-center gap-2 text-[13px] text-ink-3" role="status">
                <span className="ia-pontos" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                Pensando...
              </div>
            )}
            {error && (
              <p role="alert" className="rounded-[10px] bg-bad-bg px-3 py-2.5 text-[13.5px] text-bad">
                {error.message && !error.message.startsWith("{") ? error.message : "Não foi possível falar com a IA agora. Confira a chave e tente de novo."}
              </p>
            )}
          </div>
          <div ref={fim} />
        </div>

        {/* chave da demonstração */}
        {demo && <ChaveDemoForm atual={chaveDemo} aoMudar={setChaveDemo} />}

        {/* campo de pergunta */}
        <form
          className="flex items-end gap-2 border-t border-line px-3 py-3 pb-[max(12px,env(safe-area-inset-bottom))]"
          onSubmit={(e) => {
            e.preventDefault();
            enviar(texto);
          }}
        >
          <label htmlFor="ia-texto" className="sr-only">
            Sua pergunta
          </label>
          <textarea
            id="ia-texto"
            rows={1}
            value={texto}
            maxLength={2000}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                enviar(texto);
              }
            }}
            placeholder="Ex.: quem está atrasado este mês?"
            className="input max-h-36 min-h-[44px] flex-1 resize-none"
          />
          {ocupado ? (
            <button type="button" onClick={() => stop()} className="btn btn-secondary btn-icon" aria-label="Parar resposta">
              <Icone nome="parar" className="size-4" />
            </button>
          ) : (
            <button type="submit" className="btn btn-primary btn-icon" aria-label="Enviar pergunta" disabled={!texto.trim()}>
              <Icone nome="enviarMsg" className="size-4" />
            </button>
          )}
        </form>
      </div>
    </dialog>
  );
}

function Bolha({ papel, children }: { papel: string; children: React.ReactNode }) {
  if (papel === "user")
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-[16px] rounded-br-[6px] bg-primary px-3.5 py-2.5 text-[14px] leading-relaxed text-on-primary">{children}</div>
      </div>
    );
  return <div className="max-w-full space-y-2 text-[14px] leading-relaxed text-ink-2">{children}</div>;
}

function Chip({ nome, carregando }: { nome: string; carregando?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-[12px] text-ink-2 ring-1 ring-inset ring-line">
      {carregando ? <span className="size-3 animate-spin rounded-full border-[1.5px] border-current border-r-transparent" aria-hidden="true" /> : <Icone nome="check" className="size-3.5 text-good" animado={false} />}
      {ROTULOS[nome] ?? `consultou ${nome}`}
    </span>
  );
}

function Mensagem({ m }: { m: UIMessage }) {
  return (
    <Bolha papel={m.role}>
      {m.parts.map((p, i) => {
        if (p.type === "text") return m.role === "user" ? <span key={i}>{p.text}</span> : <Markdown key={i} texto={p.text} />;
        if (p.type.startsWith("tool-")) {
          const nome = p.type.slice(5);
          const parte = p as { state: string; output?: Record<string, unknown>; errorText?: string };
          return (
            <div key={i} className="space-y-2">
              <Chip nome={nome} carregando={parte.state !== "output-available" && parte.state !== "output-error"} />
              {parte.state === "output-available" && parte.output && nome.startsWith("propor_") && <Proposta p={parte.output} />}
            </div>
          );
        }
        return null;
      })}
    </Bolha>
  );
}

function ParteEx({ p }: { p: ParteExemplo }) {
  if (p.tipo === "texto") return <Markdown texto={p.texto} />;
  if (p.tipo === "ferramenta") return <Chip nome={p.nome} />;
  return <Proposta p={p.proposta} exemplo />;
}

/** Cartão de confirmação: a IA só propõe; quem grava é você, clicando. */
function Proposta({ p, exemplo }: { p: Record<string, unknown>; exemplo?: boolean }) {
  const [feito, setFeito] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);
  if (p.erro) return <p className="text-[13px] text-bad">{String(p.erro)}</p>;

  const confirmar = async (acao: () => Promise<{ ok?: string; erro?: string } | undefined>) => {
    if (exemplo) return avisar("Isto é um exemplo. Com a sua chave, o botão faz de verdade.");
    setOcupado(true);
    const r = await acao();
    setOcupado(false);
    if (r?.erro) avisar(r.erro);
    else setFeito(r?.ok ?? "Feito.");
  };

  const caixa = "rounded-[14px] border border-line bg-surface p-3.5 shadow-[var(--shadow-pop)]";
  if (p.tipo === "whatsapp")
    return (
      <div className={caixa}>
        <p className="text-[12px] font-medium text-ink-3">Mensagem para {String(p.cliente)} · {brl(Number(p.valor_cents))}</p>
        <p className="mt-2 whitespace-pre-line rounded-[12px] rounded-tl-[4px] bg-[oklch(0.93_0.06_150)] px-3 py-2 text-[13.5px] text-[oklch(0.25_0.03_150)]">{String(p.mensagem)}</p>
        {p.link ? (
          <a href={String(p.link)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm mt-3 w-full">
            <IconeWhatsApp className="size-4" />
            Abrir no WhatsApp
          </a>
        ) : (
          <button type="button" className="btn btn-whatsapp btn-sm mt-3 w-full" onClick={() => avisar(exemplo ? "Isto é um exemplo. No seu painel, abre o WhatsApp do cliente." : "Este cliente não tem WhatsApp cadastrado.")}>
            <IconeWhatsApp className="size-4" />
            Abrir no WhatsApp
          </button>
        )}
      </div>
    );

  if (p.tipo === "marcar_pago")
    return (
      <div className={caixa}>
        <p className="text-[12px] font-medium text-ink-3">Confirmar pagamento</p>
        <p className="mt-1 text-[14px]">
          <strong className="text-ink">{String(p.cliente)}</strong>: {String(p.descricao)} · <span className="num font-semibold text-ink">{brl(Number(p.valor_cents))}</span>
        </p>
        <p className="mt-0.5 text-[12.5px] text-ink-3">
          {FORMAS.find((f) => f.id === p.forma)?.nome ?? "Pix"} · {p.data ? dataCurta(String(p.data)) : "hoje"}
        </p>
        {feito ? (
          <p className="mt-3 flex items-center gap-1.5 text-[13.5px] font-medium text-good" role="status">
            <Icone nome="check" className="size-4" />
            {feito}
          </p>
        ) : (
          <button type="button" disabled={ocupado} className="btn btn-primary btn-sm mt-3 w-full" onClick={() => confirmar(() => confirmarPagamentoIA(String(p.cobranca_id), String(p.forma), (p.data as string) ?? null))}>
            {ocupado ? "Salvando..." : "Confirmar pagamento"}
          </button>
        )}
      </div>
    );

  if (p.tipo === "nova_cobranca")
    return (
      <div className={caixa}>
        <p className="text-[12px] font-medium text-ink-3">Nova cobrança</p>
        <p className="mt-1 text-[14px]">
          <strong className="text-ink">{String(p.cliente)}</strong>: {String(p.descricao)} · <span className="num font-semibold text-ink">{brl(Number(p.valor_cents))}</span>
        </p>
        <p className="mt-0.5 text-[12.5px] text-ink-3">Vence em {dataCurta(String(p.vencimento))}</p>
        {feito ? (
          <p className="mt-3 flex items-center gap-1.5 text-[13.5px] font-medium text-good" role="status">
            <Icone nome="check" className="size-4" />
            {feito}
          </p>
        ) : (
          <button
            type="button"
            disabled={ocupado}
            className="btn btn-primary btn-sm mt-3 w-full"
            onClick={() => confirmar(() => confirmarCobrancaIA({ cliente_id: String(p.cliente_id), descricao: String(p.descricao), valor_cents: Number(p.valor_cents), vencimento: String(p.vencimento) }))}
          >
            {ocupado ? "Criando..." : "Criar cobrança"}
          </button>
        )}
      </div>
    );
  return null;
}

/** Demonstração: a chave fica só neste navegador (sessionStorage) e vai em cada pergunta. */
function ChaveDemoForm({ atual, aoMudar }: { atual: ChaveDemo | null; aoMudar: (c: ChaveDemo | null) => void }) {
  const [aberto, setAberto] = useState(false);
  const [provedor, setProvedor] = useState<Provedor>(atual?.provedor ?? "anthropic");
  const [modelo, setModelo] = useState(atual?.modelo ?? modeloPadrao("anthropic"));
  const [chave, setChave] = useState("");
  if (atual && !aberto)
    return (
      <div className="flex items-center gap-2 border-t border-line bg-surface-2 px-4 py-2 text-[12.5px] text-ink-2">
        <Icone nome="escudo" className="size-4 text-good" animado={false} />
        <span className="flex-1">Usando a sua chave ••••{atual.chave.slice(-4)} (só neste navegador)</span>
        <button
          type="button"
          className="font-medium text-primary-text underline underline-offset-2"
          onClick={() => {
            try {
              sessionStorage.removeItem(CHAVE_SESSAO);
            } catch {}
            aoMudar(null);
          }}
        >
          Remover
        </button>
      </div>
    );
  if (!aberto)
    return (
      <div className="border-t border-line bg-surface-2 px-4 py-2.5">
        <button type="button" onClick={() => setAberto(true)} className="flex w-full items-center gap-2 text-left text-[13px] font-medium text-primary-text">
          <Icone nome="escudo" className="size-4" animado={false} />
          Use a sua chave de IA para conversar de verdade
        </button>
      </div>
    );
  return (
    <form
      className="space-y-2 border-t border-line bg-surface-2 px-4 py-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (!chave.trim()) return;
        const c = { provedor, modelo: modelo.trim() || modeloPadrao(provedor), chave: chave.trim() };
        try {
          sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(c));
        } catch {}
        aoMudar(c);
        setChave("");
        setAberto(false);
      }}
    >
      <p className="text-[12px] text-ink-3">Fica só neste navegador e vai junto de cada pergunta. Não guardamos.</p>
      <div className="grid grid-cols-2 gap-2">
        <select
          aria-label="Provedor"
          className="input !min-h-[40px] !text-[13px]"
          value={provedor}
          onChange={(e) => {
            const p = e.target.value as Provedor;
            setProvedor(p);
            setModelo(modeloPadrao(p));
          }}
        >
          {PROVEDORES.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nome}
            </option>
          ))}
        </select>
        <input aria-label="Modelo" className="input !min-h-[40px] !text-[13px]" value={modelo} onChange={(e) => setModelo(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <input aria-label="Sua chave de API" type="password" autoComplete="off" className="input !min-h-[40px] flex-1 !text-[13px]" placeholder="Cole a sua chave" value={chave} onChange={(e) => setChave(e.target.value)} />
        <button className="btn btn-primary btn-sm">Usar</button>
      </div>
    </form>
  );
}
