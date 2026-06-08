import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

async function assertAdmin(supabase: Awaited<ReturnType<typeof createClient>>) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data: profile } = await supabase
    .from("profiles").select("role").eq("id", user.id).single();
  return profile?.role === "admin";
}

/** GET /api/admin/users */
export async function GET() {
  const supabase = await createClient();
  if (!(await assertAdmin(supabase))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { data, error } = await supabase
    .from("profiles")
    .select("id, name, email, role, provider, created_at")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data, error: null });
}

/** PATCH /api/admin/users — body: { userId, role } */
export async function PATCH(request: NextRequest) {
  const supabase = await createClient();
  if (!(await assertAdmin(supabase))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { userId, role } = await request.json();
  if (!["user", "admin"].includes(role)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 422 });
  }
  const { data, error } = await supabase
    .from("profiles").update({ role }).eq("id", userId).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data, error: null });
}
