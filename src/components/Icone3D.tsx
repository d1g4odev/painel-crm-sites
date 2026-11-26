/**
 * Ícones 3D do painel (arquivos em public/icones-3d/<nome>.webp, 256 px, fundo transparente).
 *
 * Para trocar o conjunto inteiro: substitua os arquivos mantendo os MESMOS nomes, ou mude o caminho
 * em PASTA abaixo. Para usar outro arquivo num lugar só, mude o nome no mapa ICONES_3D.
 * O componente usa só os nomes deste mapa; nenhum outro lugar do código conhece os arquivos.
 */
const PASTA = "/icones-3d";

export const ICONES_3D = {
  moedas: "moedas",
  carteira: "carteira",
  calendario: "calendario",
  cliente: "cliente",
  clientes: "clientes",
  globo: "globo",
  servidor: "servidor",
  alerta: "alerta",
  ampulheta: "ampulheta",
  grafico: "grafico",
  funil: "funil",
  "aperto-de-mao": "aperto-de-mao",
  check: "check",
  relogio: "relogio",
  celular: "celular",
  engrenagem: "engrenagem",
  cadeado: "cadeado",
  foguete: "foguete",
  contrato: "contrato",
  sino: "sino",
  estrela: "estrela",
  trofeu: "trofeu",
  lupa: "lupa",
  cofre: "cofre",
  recibo: "recibo",
  dominio: "dominio",
  escudo: "escudo",
  envelope: "envelope",
  alvo: "alvo",
  cartao: "cartao",
  raio: "raio",
  pasta: "pasta",
} as const;

export type NomeIcone3D = keyof typeof ICONES_3D;

export function Icone3D({ nome, tamanho = 48, className = "" }: { nome: NomeIcone3D; tamanho?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- ícone estático pequeno, já otimizado (WebP)
    <img
      src={`${PASTA}/${ICONES_3D[nome]}.webp`}
      alt=""
      width={tamanho}
      height={tamanho}
      decoding="async"
      draggable={false}
      className={`icone-3d pointer-events-none shrink-0 select-none ${className}`}
    />
  );
}
