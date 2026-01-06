// app/api/abha/generate-otp/route.ts
import { NextResponse } from "next/server";
import { requestEnrollmentOtp } from "@/lib/abdm/enrollment";

export async function POST(req: Request) {
  try {
    // 🔐 Token system ke header se aayega
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json(
        { error: "Authorization token missing" },
        { status: 401 }
      );
    }

    const accessToken = authHeader.replace("Bearer ", "").trim();

    // 👤 User se sirf encrypted Aadhaar
    const body = await req.json();
    const encryptedAadhaar = body.loginId;

    if (!encryptedAadhaar) {
      return NextResponse.json(
        { error: "loginId (encrypted Aadhaar) is required" },
        { status: 400 }
      );
    }

    const data = await requestEnrollmentOtp(
      accessToken,
      encryptedAadhaar
    );

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Failed to request OTP",
        details: err?.response?.data || err.message
      },
      { status: 500 }
    );
  }
}
