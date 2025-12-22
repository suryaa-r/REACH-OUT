"use client";

import { useEffect, useMemo, useState } from "react";
import { type Session, type User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  type AuthRole,
  getMetadata,
  getRole,
  isOnboardedForRole,
  type ReachOutUserMetadata,
} from "@/lib/auth/roles";

type UseSessionState = {
  loading: boolean;
  session: Session | null;
  user: User | null;
  role: AuthRole | null;
  metadata: ReachOutUserMetadata;
};

export function useSession(): UseSessionState {
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState<boolean>(true);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    let mounted = true;

    if (!supabase) {
      setSession(null);
      setLoading(false);
      return;
    }

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        console.log(
          `[useSession] getSession. session: ${JSON.stringify(data?.session ?? null)}`
        );
        setSession(data.session ?? null);
        setLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setSession(null);
        setLoading(false);
      });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      console.log(
        `[useSession] onAuthStateChange. event: ${_event} session: ${JSON.stringify(
          next ?? null
        )}`
      );
      setSession(next);
      setLoading(false);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [supabase]);

  const user = session?.user ?? null;
  const role = getRole(user);
  const metadata = getMetadata(user);

  return { loading, session, user, role, metadata };
}

export function useRequireRole(requiredRole: AuthRole): {
  ready: boolean;
  loading: boolean;
  user: User | null;
  metadata: ReachOutUserMetadata;
} {
  const router = useRouter();
  const { loading, user, role, metadata } = useSession();
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    if (loading) return;

    // If Supabase isn't configured yet, send to login (it will show setup instructions).
    if (!supabase) {
      console.log(
        `[useRequireRole] supabase not configured. requiredRole: ${requiredRole}`
      );
      router.replace(`/login?role=${requiredRole}`);
      return;
    }

    if (!user) {
      console.log(
        `[useRequireRole] user not found. requiredRole: ${requiredRole}`
      );
      router.replace(`/login?role=${requiredRole}`);
      return;
    }

    // If role not set yet, send to onboarding for that role.
    if (!role) {
      console.log(
        `[useRequireRole] role not set. user: ${user.id} requiredRole: ${requiredRole}`
      );
      router.replace(
        requiredRole === "provider" ? "/onboarding/provider" : "/onboarding/user"
      );
      return;
    }

    // Prevent cross-app access
    if (role !== requiredRole) {
      router.replace(role === "provider" ? "/provider" : "/user");
      return;
    }

    // Ensure onboarding is complete for that role
    if (!isOnboardedForRole(user, requiredRole)) {
      router.replace(
        requiredRole === "provider" ? "/onboarding/provider" : "/onboarding/user"
      );
    }
  }, [loading, user, role, requiredRole, router, supabase]);

  const ready =
    !loading &&
    Boolean(user) &&
    role === requiredRole &&
    isOnboardedForRole(user, requiredRole);

  return { ready, loading, user, metadata };
}
