// app/api/v00/abha/login/verify/route.ts
import { NextResponse } from "next/server";
import { verifyLoginOtp } from "@/lib/abdm/login";

export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  const { txnId, encryptedOtp } = await req.json();

  if (!auth || !txnId || !encryptedOtp) {
    return NextResponse.json(
      { error: "INVALID_REQUEST" },
      { status: 400 }
    );
  }

  const data = await verifyLoginOtp(
    auth.replace("Bearer", "").trim(),
    { txnId, encryptedOtp }
  );

  return NextResponse.json(data);
}
