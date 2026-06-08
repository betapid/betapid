import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * GET /api/products
 * Query params:
 *   featured=true|false
 *   best_seller=true|false
 *   limit=20
 */
export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);

  let query = supabase.from("products").select("*");

  const featured = searchParams.get("featured");
  const bestSeller = searchParams.get("best_seller");
  const limit = parseInt(searchParams.get("limit") ?? "50");

  if (featured === "true") query = query.eq("is_featured", true);
  if (featured === "false") query = query.eq("is_featured", false);
  if (bestSeller === "true") query = query.eq("is_best_seller", true);
  if (bestSeller === "false") query = query.eq("is_best_seller", false);

  query = query.order("created_at", { ascending: false }).limit(limit);

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ data: null, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data, error: null });
}
