// app/api/v00/abha-address/request-otp/route.ts
import { NextResponse } from "next/server";
import { AxiosError } from "axios";
import { requestAbhaAddressOtp } from "@/lib/abdm/abhaAddressVerification";

export async function POST(req: Request) {
  try {
    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json({ error: "AUTH_MISSING" }, { status: 401 });
    }

    const { abhaAddress, otpSystem } = await req.json();
    if (!abhaAddress) {
      return NextResponse.json(
        { error: "ABHA_ADDRESS_REQUIRED" },
        { status: 400 }
      );
    }

    if (!otpSystem) {
      return NextResponse.json(
        { error: "OTP_SYSTEM_REQUIRED" },
        { status: 400 }
      );
    }

    const data = await requestAbhaAddressOtp(
      auth.replace("Bearer", "").trim(),
      otpSystem,
      abhaAddress
    );

    return NextResponse.json({
      ...data,
      message:
        `OTP sent to ${otpSystem === "abdm" ? "mobile" : "aadhaar"} linked with ABHA Address`
    });

  } catch (err) {
    if (err instanceof AxiosError) {
      return NextResponse.json(
        {
          error: "ABDM_REQUEST_FAILED",
          abdm: err.response?.data
        },
        { status: err.response?.status ?? 500 }
      );
    }

    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500 }
    );
  }
}
