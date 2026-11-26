"use client";
/**
 * Configurações > Inteligência artificial. A chave é guardada cifrada no Vault do Supabase e nunca volta
 * para o navegador: depois de salva, só aparecem os 4 últimos caracteres.
 */
import { useActionState, useState } from "react";
import { removerChaveIA, salvarIA, testarConexaoIA } from "@/lib/actions/ia";
import { PROVEDORES, modeloPadrao, type Provedor } from "@/lib/ia/provedores";
import { BotaoConfirmar, BotaoEnviar, Formulario, Mensagem } from "../Formulario";
import { Icone } from "../Icone";
import { abrirAssistente } from "../ia/abrir";
import { Campo } from "../ui";

export function ConfigIA({ provedor: inicial, modelo: modeloInicial, last4, demo }: { provedor: Provedor; modelo: string; last4: string | null; demo: boolean }) {
  const [provedor, setProvedor] = useState<Provedor>(inicial);
  const [modelo, setModelo] = useState(modeloInicial);
  const [teste, testar] = useActionState(testarConexaoIA, undefined);
  const info = PROVEDORES.find((p) => p.id === provedor)!;

  return (
    <section id="ia" className="card scroll-mt-24 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-primary-soft-2 text-primary-text">
          <Icone nome="brilho" className="size-5" />
        </span>
        <div>
          <h2 className="text-[16px] font-semibold">Inteligência artificial</h2>
          <p className="mt-1 text-[14px] text-ink-2">O assistente responde sobre os seus clientes, cobranças e sites. Use a chave da sua própria conta de IA: você paga direto ao provedor, só o que usar.</p>
        </div>
      </div>

      {demo ? (
        <div className="mt-5 rounded-[12px] bg-primary-soft p-4 text-[14px] text-ink-2">
          Na demonstração, a chave fica só no seu navegador: abra o assistente e use o campo &quot;Use a sua chave&quot;. Também dá para ver conversas de exemplo sem chave nenhuma.
          <button type="button" className="btn btn-primary btn-sm mt-3 w-full sm:w-auto" onClick={() => abrirAssistente()}>
            <Icone nome="brilho" className="size-4" />
            Abrir o assistente
          </button>
        </div>
      ) : (
        <>
          <Formulario acao={salvarIA} className="mt-5" limparAoSalvar>
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo rotulo="Provedor" nome="ia-provedor">
                <select
                  id="ia-provedor"
                  name="provider"
                  className="input"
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
              </Campo>
              <Campo rotulo="Modelo" nome="ia-modelo" dica="Escolha da lista ou digite outro nome de modelo.">
                <input id="ia-modelo" name="model" required maxLength={120} list="ia-modelos" className="input" value={modelo} onChange={(e) => setModelo(e.target.value)} />
                <datalist id="ia-modelos">
                  {info.modelos.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
              </Campo>
              <Campo
                className="sm:col-span-2"
                rotulo={last4 ? "Trocar a chave (opcional)" : "Chave da API"}
                nome="ia-chave"
                dica={
                  <>
                    Pegue a sua em{" "}
                    <a href={info.ondePegar} target="_blank" rel="noopener noreferrer" className="font-medium text-primary-text underline underline-offset-2">
                      {new URL(info.ondePegar).host}
                    </a>
                    . Fica cifrada no seu banco e não aparece de novo.
                  </>
                }
              >
                <input id="ia-chave" name="chave" type="password" autoComplete="off" spellCheck={false} maxLength={400} required={!last4} placeholder={last4 ? "Deixe em branco para manter a atual" : `${info.prefixo ?? ""}...`} className="input font-mono" />
              </Campo>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <BotaoEnviar>Salvar</BotaoEnviar>
            </div>
          </Formulario>

          {last4 && (
            <div className="mt-5 space-y-3 border-t border-line pt-4">
              <div className="flex flex-wrap items-center gap-3">
                <Icone nome="escudo" className="size-5 text-good" animado={false} />
                <p className="min-w-0 flex-1 text-[14px]">
                  Chave guardada: <span className="num font-mono font-medium">••••{last4}</span>
                </p>
                <form action={testar}>
                  <BotaoEnviar tipo="secondary" pendente="Testando..." className="btn-sm">
                    Testar conexão
                  </BotaoEnviar>
                </form>
                <BotaoConfirmar acao={removerChaveIA} texto="Remover" pergunta="Remover a chave? O assistente para de funcionar até você colocar outra." confirmar="Remover" />
              </div>
              <Mensagem resposta={teste} />
            </div>
          )}
        </>
      )}
    </section>
  );
}
