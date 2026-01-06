// app/api/auth/route.ts
import { NextResponse } from "next/server";
import { createGatewaySession } from "@/lib/abdm/auth";

export async function POST() {
  const session = await createGatewaySession();
  return NextResponse.json(session);
}
