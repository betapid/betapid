import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const tranId = formData.get("tran_id") as string;

  const supabase = await createClient();

  if (tranId) {
    await supabase
  .from("orders")
  .update({
    status: "failed",
    updated_at: new Date().toISOString(),
  })
  .eq("tran_id", tranId);
  }

  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/payment/failed`
  );
}

export async function GET() {
  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/payment/failed`
  );
}
