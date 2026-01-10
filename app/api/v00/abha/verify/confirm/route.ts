// app/api/v00/abha/verify/confirm/route.ts
import { NextResponse } from "next/server";
import { verifyLoginOtp } from "@/lib/abdm/verification";

export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  if (!auth) {
    return NextResponse.json({ error: "Auth missing" }, { status: 401 });
  }

  const { txnId, otp, otpSystem } = await req.json();

  const data = await verifyLoginOtp(
    auth.replace("Bearer", "").trim(),
    {
      txnId,
      encryptedOtp: otp,
      otpSystem
    }
  );

  return NextResponse.json(data);
}
