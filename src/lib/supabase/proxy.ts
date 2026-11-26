import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL } from "./env";
import { REMEMBER_COOKIE, withRememberAge } from "./remember";

/** Páginas abertas para quem não entrou. Todo o resto do painel exige login. */
const PUBLICAS = ["/entrar", "/criar-conta"];

/** Renova a sessão, aplica o "manter conectado" e manda para /entrar quem não está logado. */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const marker = request.cookies.get(REMEMBER_COOKIE)?.value;
  const remember = marker === "1";

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, withRememberAge(options, remember)));
        if (headers) Object.entries(headers).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  let user = data?.claims;
  const { pathname } = request.nextUrl;

  // sessão sem marcador = navegador foi fechado (sessão curta) ou passaram os 90 dias: desloga
  if (user && !marker) {
    await supabase.auth.signOut({ scope: "local" });
    user = undefined;
  }

  if (!user && !PUBLICAS.includes(pathname)) {
    if (pathname.startsWith("/api/")) return NextResponse.json({ erro: "Entre no painel primeiro." }, { status: 401 });
    const url = request.nextUrl.clone();
    url.pathname = "/entrar";
    url.search = "";
    if (pathname !== "/") url.searchParams.set("next", pathname);
    const res = NextResponse.redirect(url);
    response.cookies.getAll().forEach((c) => res.cookies.set(c)); // leva junto a limpeza/renovação dos cookies
    return res;
  }
  return response;
}
