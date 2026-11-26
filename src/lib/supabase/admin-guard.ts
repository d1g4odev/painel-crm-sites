import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "./server";

/**
 * Garante usuário logado, com a 2FA confirmada quando ativa, e que ele é o admin.
 * Usar no layout do painel e em toda página. Retorna o cliente autenticado.
 */
export async function requireAdmin() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;
  if (!userId) redirect("/entrar");

  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const mfaEnabled = aal?.nextLevel === "aal2";
  if (mfaEnabled && aal?.currentLevel !== "aal2") redirect("/entrar");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
  if (profile?.role !== "admin") redirect("/entrar?erro=sem-acesso");
  return { supabase, userId, email: (claimsData?.claims?.email as string | undefined) ?? "", mfaEnabled };
}

/**
 * Para server actions e rotas de API: lança erro se não for o admin (com 2FA confirmada).
 * A RLS do banco faz a mesma conferência; isto é a primeira barreira, não a única.
 */
export async function assertAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.rpc("is_admin");
  if (data !== true) throw new Error("Sem permissão. Entre de novo no painel.");
  return supabase;
}
