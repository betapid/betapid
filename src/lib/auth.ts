import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types";

export type AuthSession = {
  user: {
    id: string;
    email: string;
  };
  profile: Profile;
};

/** Returns the authenticated user and their profile, or null. */
export async function getServerUser(): Promise<AuthSession | null> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) return null;

  return {
    user: {
      id: user.id,
      email: user.email ?? "",
    },
    profile,
  };
}

/** Redirects to login if user is not authenticated. */
export async function requireAuth(
  redirectTo = "/login"
): Promise<AuthSession> {
  const { redirect } = await import("next/navigation");

  const session = await getServerUser();

  if (!session) {
    redirect(redirectTo);
  }

  return session as AuthSession;
}

/** Throws a 404 if user is not admin. */
export async function requireAdmin(): Promise<AuthSession> {
  const { notFound } = await import("next/navigation");

  const session = await requireAuth();

  if (session.profile.role !== "admin") {
    notFound();
  }

  return session;
}