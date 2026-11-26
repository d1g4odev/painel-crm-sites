"use client";
import { useState } from "react";
import { salvarConfiguracoes } from "@/lib/actions/configuracoes";
import { hojeISO } from "@/lib/format";
import { corSobre, PALETA_SUGERIDA } from "@/lib/tema";
import type { Settings } from "@/lib/types";
import { CAMPOS_MODELO, preencherModelo } from "@/lib/whatsapp";
import { BotaoEnviar, Formulario } from "../Formulario";
import { UploadImagem } from "../UploadImagem";
import { Campo } from "../ui";

export function FormularioMarca({ s }: { s: Settings }) {
  const [cor, setCor] = useState(s.primary_color);
  const [modelo, setModelo] = useState(s.charge_template);
  const [empresa, setEmpresa] = useState(s.company_name);
  const [pix, setPix] = useState(s.pix_key);

  // prévia ao vivo: troca a cor do painel inteiro enquanto você escolhe (só salva no botão)
  const aplicar = (c: string) => {
    setCor(c);
    if (/^#[0-9a-fA-F]{6}$/.test(c)) {
      document.documentElement.style.setProperty("--brand", c);
      document.documentElement.style.setProperty("--on-brand", corSobre(c));
    }
  };

  const exemplo = preencherModelo(modelo, { nome: "Ana Souza", descricao: "Manutenção do site", valor_cents: 14900, vencimento: hojeISO(), competencia: hojeISO(), pix, empresa });

  return (
    <Formulario acao={salvarConfiguracoes} className="space-y-3">
      <section className="card p-5 sm:p-6">
        <h2 className="text-[16px] font-semibold">Sua marca</h2>
        <p className="mt-1 text-[14px] text-ink-2">Aparece no menu, na tela de login e nas mensagens.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Campo rotulo="Nome do estúdio ou empresa" nome="company_name">
            <input id="company_name" name="company_name" required maxLength={60} value={empresa} onChange={(e) => setEmpresa(e.target.value)} className="input" />
          </Campo>
          <Campo rotulo="Seu nome" nome="owner_name" dica="Usado na saudação da visão geral.">
            <input id="owner_name" name="owner_name" maxLength={60} defaultValue={s.owner_name} className="input" />
          </Campo>
          <UploadImagem nome="logo_url" pasta="marca" valorInicial={s.logo_url} rotulo="Logo" dica="Quadrado de preferência. Fundo transparente fica melhor." />
          <UploadImagem nome="avatar_url" pasta="perfil" valorInicial={s.avatar_url} rotulo="Sua foto" redondo />
        </div>

        <fieldset className="mt-6">
          <legend className="label">Cor principal</legend>
          <div className="flex flex-wrap items-center gap-2">
            {PALETA_SUGERIDA.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => aplicar(c)}
                aria-label={`Usar a cor ${c}`}
                aria-pressed={cor.toLowerCase() === c}
                className={`size-11 rounded-full ring-offset-2 ring-offset-surface transition-shadow duration-150 lg:size-9 ${cor.toLowerCase() === c ? "ring-2 ring-ink" : "hover:ring-2 hover:ring-line-2"}`}
                style={{ background: c }}
              />
            ))}
            <label className="flex min-h-[44px] items-center gap-2 rounded-full border border-line-2 py-1 pl-1 pr-3 text-[13.5px]">
              <input type="color" value={/^#[0-9a-fA-F]{6}$/.test(cor) ? cor : "#4a47d6"} onChange={(e) => aplicar(e.target.value)} className="size-8 cursor-pointer rounded-full border-0 bg-transparent p-0" aria-label="Escolher outra cor" />
              Outra cor
            </label>
            <input name="primary_color" value={cor} onChange={(e) => aplicar(e.target.value)} maxLength={7} className="input num !w-[110px]" aria-label="Código da cor" />
          </div>
          <p className="hint">Os tons de fundo, botões e destaques saem desta cor, no tema claro e no escuro.</p>
        </fieldset>
      </section>

      <section className="card p-5 sm:p-6">
        <h2 className="text-[16px] font-semibold">Cobrança pelo WhatsApp</h2>
        <p className="mt-1 text-[14px] text-ink-2">O botão Cobrar abre o WhatsApp do cliente com esta mensagem pronta. Você só aperta enviar.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Campo rotulo="Seu WhatsApp" nome="whatsapp" dica="Com DDD.">
            <input id="whatsapp" name="whatsapp" inputMode="tel" maxLength={20} defaultValue={s.whatsapp} className="input" />
          </Campo>
          <Campo rotulo="Chave Pix" nome="pix_key">
            <input id="pix_key" name="pix_key" maxLength={120} value={pix} onChange={(e) => setPix(e.target.value)} className="input" />
          </Campo>
          <Campo rotulo="Mensagem de cobrança" nome="charge_template" className="sm:col-span-2">
            <textarea id="charge_template" name="charge_template" required maxLength={1000} rows={4} value={modelo} onChange={(e) => setModelo(e.target.value)} className="input" />
          </Campo>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CAMPOS_MODELO.map((c) => (
            <button key={c.chave} type="button" onClick={() => setModelo((m) => `${m}${m.endsWith(" ") ? "" : " "}${c.chave}`)} title={c.desc} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[12px] text-ink-2 ring-1 ring-inset ring-line hover:text-ink pointer-coarse:py-2">
              {c.chave}
            </button>
          ))}
        </div>
        <div className="mt-5">
          <p className="label">Como o cliente recebe</p>
          <div className="max-w-md rounded-[14px] rounded-tr-[4px] bg-[oklch(0.93_0.06_150)] px-3.5 py-2.5 text-[14px] text-[oklch(0.25_0.03_150)] dark:bg-[oklch(0.35_0.06_150)]">
            <p className="whitespace-pre-line">{exemplo}</p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
        <p className="text-[13px] text-ink-3">A cor já aparece enquanto você escolhe; só vale depois de salvar.</p>
        <BotaoEnviar>Salvar configurações</BotaoEnviar>
      </div>
    </Formulario>
  );
}
