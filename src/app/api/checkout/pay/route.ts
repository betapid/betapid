import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { orderId } = await req.json();

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID missing" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data: order, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (error || !order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    const tranId = `BP_${order.id}_${Date.now()}`;

    await supabase
      .from("orders")
      .update({
        tran_id: tranId,
      })
      .eq("id", order.id);

    const payload = {
      store_id: process.env.SSLCOMMERZ_STORE_ID ?? "",
      store_passwd: process.env.SSLCOMMERZ_STORE_PASSWORD ?? "",

      total_amount: String(order.total),

      currency: "BDT",

      tran_id: tranId,

      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/ssl/success`,
      fail_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/ssl/fail`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/ssl/cancel`,

      cus_name: order.name ?? "",
      cus_email: "customer@betapid.com",
      cus_phone: order.phone ?? "",
      cus_add1: order.address ?? "",
      cus_city: "Dhaka",
      cus_country: "Bangladesh",

      shipping_method: "NO",

      product_name: "BetaPID Hardware Order",
      product_category: "Electronics",
      product_profile: "general",
    };

    const response = await fetch(
      "https://sandbox.sslcommerz.com/gwprocess/v4/api.php",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(payload),
      }
    );

    const sslData = await response.json();

    if (!sslData?.GatewayPageURL) {
      return NextResponse.json(
        {
          error: "Failed to initialize payment",
          sslData,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      gatewayUrl: sslData.GatewayPageURL,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        error: "Internal server error",
      },
      {
        status: 500,
      }
    );
  }
}