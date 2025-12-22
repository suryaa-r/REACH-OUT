import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

const SUPABASE_TIMEOUT_MS = 2500;

const fetchWithTimeout: typeof fetch = (input, init) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SUPABASE_TIMEOUT_MS);

  // If the caller already provided a signal, we still enforce our timeout by overriding it.
  return fetch(input, { ...(init ?? {}), signal: controller.signal }).finally(() =>
    clearTimeout(timeout)
  );
};

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Allow the app to run without Supabase configured (no auth/session middleware).
  if (!url || !key) return supabaseResponse;

  const supabase = createServerClient(url, key, {
    global: { fetch: fetchWithTimeout },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // Never let Supabase network calls stall middleware long enough to trigger upstream timeouts.
  try {
    await supabase.auth.getUser();
  } catch {
    // ignore (timeouts/aborts/network), proceed without blocking the request
  }

  return supabaseResponse;
}
