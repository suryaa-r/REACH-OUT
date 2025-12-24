import { type NextRequest, NextResponse } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { type User } from "@supabase/supabase-js";
import { getRole, isOnboardedForRole } from "@/lib/auth/roles";

const SUPABASE_TIMEOUT_MS = 2500;

const fetchWithTimeout: typeof fetch = (input, init) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SUPABASE_TIMEOUT_MS);

  // If the caller already provided a signal, we still enforce our timeout by overriding it.
  return fetch(input, { ...(init ?? {}), signal: controller.signal }).finally(() =>
    clearTimeout(timeout)
  );
};

function redirect(request: NextRequest, to: string) {
  // IMPORTANT:
  // - `url.pathname` must NOT contain `?query`, otherwise it becomes `%3F` and causes 404s.
  // - preserve query string when provided.
  const url = request.nextUrl.clone();

  // Absolute redirect
  if (to.startsWith("http://") || to.startsWith("https://")) {
    return NextResponse.redirect(to);
  }

  const [path, search = ""] = to.split("?");
  url.pathname = path;
  url.search = search ? `?${search}` : "";

  return NextResponse.redirect(url);
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Allow the app to run without Supabase configured (no auth/session middleware).
  if (!url || !key) return supabaseResponse;

  const pathname = request.nextUrl.pathname;

  const isLogin = pathname === "/login";
  const isUserApp = pathname === "/user" || pathname.startsWith("/user/");
  const isProviderApp = pathname === "/provider" || pathname.startsWith("/provider/");
  const isAdminApp = pathname === "/admin" || pathname.startsWith("/admin/");
  const isOnboardingUser = pathname === "/onboarding/user";
  const isOnboardingProvider = pathname === "/onboarding/provider";

  const isAuthRelated =
    isLogin || pathname.startsWith("/onboarding/") || isUserApp || isProviderApp || isAdminApp;

  const supabase = createServerClient(url, key, {
    global: { fetch: fetchWithTimeout },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(
        cookiesToSet: Array<{
          name: string;
          value: string;
          options: CookieOptions;
        }>
      ) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // If this isn't an auth-related route, just refresh cookies/session and move on.
  if (!isAuthRelated) {
    try {
      await supabase.auth.getUser();
    } catch {
      // ignore
    }
    return supabaseResponse;
  }

  // Route protection / routing fixes
  let user: User | null = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user ?? null;
  } catch {
    // If Supabase is temporarily unavailable, don't hard-block routes.
    return supabaseResponse;
  }

  if (!user) {
    if (isLogin) return supabaseResponse;
    if (isProviderApp || isOnboardingProvider) return redirect(request, "/login?role=provider");
    if (isAdminApp) return redirect(request, "/login?role=admin");
    // default: user experience
    return redirect(request, "/login?role=user");
  }

  const role = getRole(user);

  // Visiting /login while signed in => bounce to the correct place
  if (isLogin) {
    if (role === "provider") {
      return isOnboardedForRole(user, "provider")
        ? redirect(request, "/provider")
        : redirect(request, "/onboarding/provider");
    }

    if (role === "admin") return redirect(request, "/admin");

    // role "user" or unset => go user onboarding/app
    return role === "user" && isOnboardedForRole(user, "user")
      ? redirect(request, "/user")
      : redirect(request, "/onboarding/user");
  }

  // Admin protection
  if (isAdminApp) {
    if (role !== "admin") return redirect(request, "/login?role=admin");
    return supabaseResponse;
  }

  // Provider area protection
  if (isProviderApp) {
    if (role !== "provider") {
      if (role === "user") return redirect(request, "/user");
      if (role === "admin") return redirect(request, "/admin");
      return redirect(request, "/onboarding/provider");
    }
    if (!isOnboardedForRole(user, "provider")) return redirect(request, "/onboarding/provider");
    return supabaseResponse;
  }

  // User area protection
  if (isUserApp) {
    if (role !== "user") {
      if (role === "provider") return redirect(request, "/provider");
      if (role === "admin") return redirect(request, "/admin");
      return redirect(request, "/onboarding/user");
    }
    if (!isOnboardedForRole(user, "user")) return redirect(request, "/onboarding/user");
    return supabaseResponse;
  }

  // Onboarding protection (prevent wrong-role onboarding + skip if already onboarded)
  if (isOnboardingProvider) {
    if (role === "user") return redirect(request, "/onboarding/user");
    if (role === "admin") return redirect(request, "/admin");
    if (role === "provider" && isOnboardedForRole(user, "provider")) return redirect(request, "/provider");
    return supabaseResponse;
  }

  if (isOnboardingUser) {
    if (role === "provider") return redirect(request, "/onboarding/provider");
    if (role === "admin") return redirect(request, "/admin");
    if (role === "user" && isOnboardedForRole(user, "user")) return redirect(request, "/user");
    return supabaseResponse;
  }

  return supabaseResponse;
}
