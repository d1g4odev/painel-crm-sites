"use client";
/**
 * Cena 3D da "Saúde dos sites" (Three.js via react-three-fiber). Carregada sob demanda, só na tela Sites.
 * Uma coluna por site: altura = tempo de resposta, cor = status. Gira devagar; fora do ar pulsa.
 * Passe o mouse para ver o site; clique para abrir o detalhe.
 */
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import type { Group, Mesh, MeshStandardMaterial } from "three";
import { alturaColuna, corColuna, grade, maiorTempo, type ColunaSite } from "./tipos";

const ESPACO = 1.35;
const ALTURA_MAX = 2.6;

function Coluna({ c, x, z, ativo, aoFocar, aoAbrir, parado, maxMs }: { c: ColunaSite; x: number; z: number; maxMs: number; ativo: boolean; aoFocar: (c: ColunaSite | null) => void; aoAbrir: (c: ColunaSite) => void; parado: boolean }) {
  const malha = useRef<Mesh>(null);
  const h = Math.max(0.12, alturaColuna(c, maxMs) * ALTURA_MAX);
  const cor = corColuna(c);
  const nascer = useRef(parado ? 1 : 0);

  useFrame((_, dt) => {
    const m = malha.current;
    if (!m) return;
    // cresce do chão na primeira vez
    if (nascer.current < 1) nascer.current = Math.min(1, nascer.current + dt * 1.4);
    const e = 1 - Math.pow(1 - nascer.current, 3);
    const alvo = ativo ? 1.06 : 1;
    m.scale.x += (alvo - m.scale.x) * 0.2;
    m.scale.z += (alvo - m.scale.z) * 0.2;
    m.scale.y = Math.max(0.001, e);
    m.position.y = (h * e) / 2;
    const mat = m.material as MeshStandardMaterial;
    mat.emissiveIntensity = c.status === "down" && !parado ? 0.35 + Math.sin(performance.now() / 260) * 0.3 : ativo ? 0.35 : 0.08;
  });

  return (
    <mesh
      ref={malha}
      position={[x, h / 2, z]}
      castShadow
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        aoFocar(c);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        aoFocar(null);
        document.body.style.cursor = "";
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        aoAbrir(c);
      }}
    >
      <boxGeometry args={[0.82, h, 0.82]} />
      <meshStandardMaterial color={cor} emissive={cor} emissiveIntensity={0.08} roughness={0.42} metalness={0.08} />
    </mesh>
  );
}

function Cena({ colunas, parado, aoFocar, aoAbrir, foco, escuro }: { colunas: ColunaSite[]; parado: boolean; aoFocar: (c: ColunaSite | null) => void; aoAbrir: (c: ColunaSite) => void; foco: ColunaSite | null; escuro: boolean }) {
  const grupo = useRef<Group>(null);
  const { lado, pos } = grade(colunas.length);
  const meio = ((lado - 1) * ESPACO) / 2;
  const maxMs = maiorTempo(colunas);
  useFrame((_, dt) => {
    if (!parado && grupo.current && !foco) grupo.current.rotation.y += dt * 0.12;
  });
  const chao = useMemo(() => lado * ESPACO + 0.8, [lado]);
  return (
    <>
      <ambientLight intensity={escuro ? 0.55 : 0.85} />
      <directionalLight position={[6, 10, 4]} intensity={escuro ? 1.6 : 1.9} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-5, 4, -6]} intensity={0.35} />
      <group ref={grupo} rotation={[0, Math.PI / 4, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.01, 0]}>
          <planeGeometry args={[chao, chao]} />
          <meshStandardMaterial color={escuro ? "#23242b" : "#e9eaef"} roughness={1} />
        </mesh>
        <gridHelper args={[chao, lado * 2, escuro ? "#3a3c46" : "#cfd1d9", escuro ? "#2c2e36" : "#dcdee5"]} position={[0, 0.002, 0]} />
        {colunas.map((c, i) => {
          const { col, lin } = pos(i);
          return <Coluna key={c.id} c={c} maxMs={maxMs} x={col * ESPACO - meio} z={lin * ESPACO - meio} ativo={foco?.id === c.id} aoFocar={aoFocar} aoAbrir={aoAbrir} parado={parado} />;
        })}
      </group>
    </>
  );
}

export default function Cidade3D({ colunas, parado, aoAbrir, escuro, aoPronto }: { colunas: ColunaSite[]; parado: boolean; aoAbrir: (c: ColunaSite) => void; escuro: boolean; aoPronto?: () => void }) {
  const [foco, setFoco] = useState<ColunaSite | null>(null);
  const lado = grade(colunas.length).lado;
  // tela estreita: câmera mais longe para caber tudo
  const estreito = typeof window !== "undefined" && window.innerWidth < 640;
  const dist = (3.2 + lado * 0.95) * (estreito ? 1.5 : 1);
  return (
    <div className="relative size-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        frameloop={parado ? "demand" : "always"}
        camera={{ position: [dist * 0.9, dist * 0.75, dist * 0.9], fov: 32, near: 0.1, far: 100 }}
        onCreated={({ camera }) => {
          camera.lookAt(0, 0.6, 0);
          aoPronto?.();
        }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        aria-hidden="true"
      >
        <Cena colunas={colunas} parado={parado} aoFocar={setFoco} aoAbrir={aoAbrir} foco={foco} escuro={escuro} />
      </Canvas>
      {foco && (
        <div className="pointer-events-none absolute left-3 top-3 rounded-[10px] bg-ink px-3 py-2 text-[12.5px] text-bg shadow-[var(--shadow-pop)]" role="status">
          <p className="font-medium">{foco.nome}</p>
          <p className="opacity-75">
            {foco.cliente} · {foco.status === "down" ? "fora do ar" : foco.ms != null ? `${foco.ms} ms` : "sem checagem"}
            {foco.uptime30 != null ? ` · ${String(foco.uptime30).replace(".", ",")}% em 30 dias` : ""}
          </p>
        </div>
      )}
    </div>
  );
}
