"use client";
import { Icone } from "../Icone";
import { abrirAssistente, preCarregarAssistente } from "./abrir";

/** Botão que abre o assistente. "lateral" vai na barra do computador; "topo" no cabeçalho do celular. */
export function BotaoAssistente({ variante }: { variante: "lateral" | "topo" }) {
  if (variante === "topo")
    return (
      <button type="button" onClick={() => abrirAssistente()} onPointerEnter={preCarregarAssistente} onFocus={preCarregarAssistente} className="grid size-11 shrink-0 place-items-center rounded-full text-primary-text hover:bg-primary-soft" aria-label="Abrir assistente">
        <Icone nome="brilho" className="size-[22px]" />
      </button>
    );
  return (
    <button
      type="button"
      aria-label="Perguntar ao assistente"
      onClick={() => abrirAssistente()} onPointerEnter={preCarregarAssistente} onFocus={preCarregarAssistente}
      className="group flex w-full items-center gap-2.5 rounded-[12px] bg-primary-soft px-3 py-2.5 text-left text-[14px] font-medium text-primary-text ring-1 ring-inset ring-primary/15 transition-colors hover:bg-primary-soft-2"
    >
      <Icone nome="brilho" className="size-[18px]" />
      <span className="flex-1">Assistente</span>
      <kbd className="hidden rounded-[6px] bg-surface px-1.5 py-0.5 font-sans text-[11px] text-ink-3 ring-1 ring-inset ring-line xl:inline">⌘ J</kbd>
    </button>
  );
}
