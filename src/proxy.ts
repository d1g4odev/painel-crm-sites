import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  // tudo passa pelo proxy, menos arquivos estáticos
  matcher: ["/((?!_next/static|_next/image|icones-3d|favicon.ico|icon.svg|robots.txt).*)"],
};
