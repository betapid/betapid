import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const tranId = formData.get("tran_id") as string;
  const status = formData.get("status") as string;

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (status !== "VALID" && status !== "VALIDATED") {
    return NextResponse.redirect(`${appUrl}/payment/failed`);
  }

  const supabase = await createClient();

  if (tranId) {
    await supabase
  .from("orders")
  .update({
    status: "paid",
    updated_at: new Date().toISOString(),
  })
  .eq("tran_id", tranId);
  }

  return NextResponse.redirect(`${appUrl}/payment/success`);
}

export async function GET() {
  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/`
  );
}
