import { type User } from "@supabase/supabase-js";

export type AuthRole = "user" | "provider" | "admin";

export type ProviderServiceKey = "babysitter" | "eldercare";

export type KycStatus = "pending" | "verified" | "rejected";

export type ReachOutUserMetadata = {
  role?: AuthRole;

  full_name?: string;
  city?: string;

  user_onboarded?: boolean;

  provider_onboarded?: boolean;
  provider_services?: ProviderServiceKey[];
  kyc_status?: KycStatus;
};

export function getMetadata(user: User | null): ReachOutUserMetadata {
  const md = (user?.user_metadata ?? {}) as Partial<ReachOutUserMetadata>;
  return md;
}

export function getRole(user: User | null): AuthRole | null {
  const role = getMetadata(user).role;
  return role ?? null;
}

export function isOnboardedForRole(
  user: User | null,
  role: AuthRole
): boolean {
  const md = getMetadata(user);
  if (role === "user") return Boolean(md.user_onboarded);
  if (role === "provider") return Boolean(md.provider_onboarded);
  if (role === "admin") return true;
  return false;
}
