import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { cookies } from "next/headers";
import { AnimadorEntrada } from "@/components/movimento/AnimadorEntrada";
import { AnimadorIcones } from "@/components/movimento/AnimadorIcones";
import { Avisos } from "@/components/Avisos";
import { BoasVindas } from "@/components/demo/BoasVindas";
import { MODO_DEMO } from "@/lib/demo";
import { lerMarca } from "@/lib/marca";
import { corSobre } from "@/lib/tema";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const marca = await lerMarca();
  return {
    title: { default: `Painel · ${marca.company_name}`, template: `%s · ${marca.company_name}` },
    description: "Painel de gestão: clientes, sites, mensalidades e vendas.",
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#121216" },
  ],
};

const SCRIPT_ANIMA = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-anima","")}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [marca, c] = await Promise.all([lerMarca(), cookies()]);
  const tema = c.get("tema")?.value;
  const dataTheme = tema === "escuro" ? "dark" : tema === "claro" ? "light" : undefined;
  const estilo = { "--brand": marca.primary_color, "--on-brand": corSobre(marca.primary_color) } as React.CSSProperties;

  return (
    <html lang="pt-BR" data-theme={dataTheme} style={estilo} className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* liga as animações de entrada só com JavaScript e sem "reduzir movimento" (antes de pintar a tela) */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_ANIMA }} />
      </head>
      <body className="min-h-dvh">
        {children}
        <AnimadorEntrada />
        <AnimadorIcones />
        <Avisos />
        {MODO_DEMO && <BoasVindas />}
      </body>
    </html>
  );
}
