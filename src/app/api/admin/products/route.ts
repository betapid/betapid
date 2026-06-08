import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

async function assertAdmin(supabase: Awaited<ReturnType<typeof createClient>>) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  return profile?.role === "admin";
}

/**
 * GET /api/admin/products
 * Returns all products (admin only).
 */
export async function GET() {
  const supabase = await createClient();

  if (!(await assertAdmin(supabase))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data, error: null });
}

/**
 * POST /api/admin/products
 * Body: { name, description?, price, image?, is_featured, is_best_seller }
 * Image upload should be done client-side to Supabase Storage first;
 * pass the storage path as `image`.
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();

  if (!(await assertAdmin(supabase))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const { name, description, price, image, is_featured, is_best_seller } = body;

  if (!name || price === undefined) {
    return NextResponse.json(
      { error: "name and price are required" },
      { status: 422 }
    );
  }

  const { data, error } = await supabase
    .from("products")
    .insert({
      name,
      description: description ?? null,
      price: parseFloat(price),
      image: image ?? null,
      is_featured: is_featured ?? true,
      is_best_seller: is_best_seller ?? false,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data, error: null }, { status: 201 });
}
