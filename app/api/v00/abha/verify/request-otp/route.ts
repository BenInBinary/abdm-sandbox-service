// app/api/v00/abha/verify/request-otp/route.ts
import { NextResponse } from "next/server";
import { AxiosError } from "axios";
import { requestLoginOtp } from "@/lib/abdm/verification";

export async function POST(req: Request) {
  try {
    // 1️⃣ Auth header check
    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json(
        { error: "AUTH_MISSING" },
        { status: 401 }
      );
    }

    // 2️⃣ Body parse
    const body = await req.json();
    const { loginId, loginHint, otpSystem } = body;

    // 3️⃣ Validation
    if (!loginId || !loginHint || !otpSystem) {
      return NextResponse.json(
        {
          error: "INVALID_REQUEST",
          message: "loginId, loginHint and otpSystem are required"
        },
        { status: 400 }
      );
    }

    if (!["abha-number", "mobile", "aadhaar"].includes(loginHint)) {
      return NextResponse.json(
        {
          error: "INVALID_LOGIN_HINT",
          message: "loginHint must be 'abha-number', 'mobile' or 'aadhaar'"
        },
        { status: 400 }
      );
    }

    if (!["aadhaar", "abdm"].includes(otpSystem)) {
      return NextResponse.json(
        {
          error: "INVALID_OTP_SYSTEM",
          message: "otpSystem must be 'aadhaar' or 'abdm'"
        },
        { status: 400 }
      );
    }

    // 4️⃣ Call ABDM lib
    const data = await requestLoginOtp(
      auth.replace("Bearer", "").trim(),
      {
        loginId,
        loginHint,
        otpSystem
      }
    );

    // 5️⃣ Success
    return NextResponse.json(data);

  } catch (err) {
    // 🔥 Proper error surfacing
    if (err instanceof AxiosError) {
      return NextResponse.json(
        {
          error: "ABDM_REQUEST_FAILED",
          status: err.response?.status,
          abdm: err.response?.data ?? null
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
