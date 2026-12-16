import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { canAccessPath, normalizeRole } from "@/utils/roles";

function redirectWithSessionCookies(
  request: NextRequest,
  response: NextResponse,
  pathname: string,
) {
  const redirectResponse = NextResponse.redirect(new URL(pathname, request.url));
  response.cookies.getAll().forEach((cookie) => redirectResponse.cookies.set(cookie));
  for (const header of ["cache-control", "expires", "pragma"]) {
    const value = response.headers.get(header);
    if (value) redirectResponse.headers.set(header, value);
  }
  return redirectResponse;
}

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
          Object.entries(headers).forEach(([key, value]) => supabaseResponse.headers.set(key, value));
        },
      },
    },
  );

  const { data, error } = await supabase.auth.getClaims();
  if (error && error.name !== "AuthSessionMissingError") {
    throw new Error("Sesi Supabase tidak dapat diverifikasi.", { cause: error });
  }

  const claims = error ? null : data?.claims ?? null;
  const pathname = request.nextUrl.pathname;
  const isPublicRoute = pathname === "/login" || pathname === "/akses-ditolak";

  if (!claims?.sub && !isPublicRoute) {
    return redirectWithSessionCookies(request, supabaseResponse, "/login");
  }

  if (claims?.sub && pathname === "/login") {
    const role = normalizeRole(
      typeof claims.app_metadata === "object" && claims.app_metadata !== null
        ? claims.app_metadata.role
        : undefined,
    );
    return redirectWithSessionCookies(
      request,
      supabaseResponse,
      role ? "/dashboard" : "/akses-ditolak",
    );
  }

  if (claims?.sub && pathname !== "/akses-ditolak") {
    const role = normalizeRole(
      typeof claims.app_metadata === "object" && claims.app_metadata !== null
        ? claims.app_metadata.role
        : undefined,
    );
    if (!role) return redirectWithSessionCookies(request, supabaseResponse, "/akses-ditolak");
    if (pathname === "/") return redirectWithSessionCookies(request, supabaseResponse, "/dashboard");
    if (!canAccessPath(role, pathname)) {
      return redirectWithSessionCookies(request, supabaseResponse, "/akses-ditolak");
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
