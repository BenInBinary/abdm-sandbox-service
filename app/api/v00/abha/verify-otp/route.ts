// app/api/abha/verify-otp/route.ts
import { NextResponse } from "next/server";
import { enrolByAadhaar } from "@/lib/abdm/enrollment";

export async function POST(req: Request) {
  try {
    // 🔐 Gateway access token (system level)
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json(
        { error: "Authorization token missing" },
        { status: 401 }
      );
    }

    const accessToken = authHeader.replace("Bearer", "").trim();

    // 👤 User input (ONLY these fields)
    const body = await req.json();
    const { txnId, otpValue, mobile } = body;

    if (!txnId || !otpValue) {
      return NextResponse.json(
        { error: "txnId and otpValue are required" },
        { status: 400 }
      );
    }

    const data = await enrolByAadhaar(accessToken, {
      txnId,
      otpValue,
      mobile
    });

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Failed to verify OTP / enrol ABHA",
        details: err?.response?.data || err.message
      },
      { status: 500 }
    );
  }
}
