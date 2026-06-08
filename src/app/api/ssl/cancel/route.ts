import { NextResponse } from "next/server";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export async function POST() {
  return NextResponse.redirect(`${appUrl}/cart`);
}

export async function GET() {
  return NextResponse.redirect(`${appUrl}/cart`);
}
