import { NextResponse } from "next/server";
import { AxiosError } from "axios";
import { verifyAbhaAddressOtp } from "@/lib/abdm/abhaAddressVerification";

export async function POST(req: Request) {
  try {
    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json(
        { error: "AUTH_MISSING" },
        { status: 401 }
      );
    }

    const { txnId, otpSystem, otp } = await req.json();

    if (!txnId || !otpSystem || !otp) {
      return NextResponse.json(
        { error: "TXN_ID_OTP_SYSTEM_AND_OTP_REQUIRED" },
        { status: 400 }
      );
    }

    const data = await verifyAbhaAddressOtp(
      auth.replace("Bearer", "").trim(), // ✅ gateway token
      txnId,
      otpSystem,
      otp
    );

    return NextResponse.json({
      ...data,
      message: "ABHA Address verified successfully"
    });

  } catch (err) {
    // 🔥 REAL ERROR BACK TO POSTMAN
    if (err instanceof AxiosError) {
      return NextResponse.json(
        {
          error: "ABDM_VERIFY_FAILED",
          status: err.response?.status,
          abdm: err.response?.data
        },
        { status: err.response?.status ?? 500 }
      );
    }

    return NextResponse.json(
      {
        error: "INTERNAL_SERVER_ERROR",
        message: (err as Error).message
      },
      { status: 500 }
    );
  }
}
