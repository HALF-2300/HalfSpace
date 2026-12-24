import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { TRANSLATED } from "./lib/locale";

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const match = pathname.match(/^\/(es|zh)(\/.*)?$/);
  if (!match) return NextResponse.next();

  const rest = match[2] ?? "/";
  const bare = rest === "" ? "/" : rest;
  // Old /es and /zh pages were mixed English, Arabic or unfinished. Only real translations stay open.
  const open = TRANSLATED.has(bare) || bare === "/" || bare === "/deep-space-phenomena" || (bare.startsWith("/questions/") && TRANSLATED.has("/questions")) || (bare.startsWith("/mysteries/") && TRANSLATED.has("/mysteries")) || ["/missions/", "/sky/", "/atlas/", "/labs/", "/glossary/"].some((prefix) => bare.startsWith(prefix));
  if (open) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = bare;
  url.search = search;
  return NextResponse.redirect(url, 302);
}

export const config = {
  matcher: ["/es", "/es/:path*", "/zh", "/zh/:path*"],
};
