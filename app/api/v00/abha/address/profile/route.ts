// app/api/v00/abha/address/profile/route.ts
import { NextResponse } from "next/server";
import { getAbhaAddressProfile } from "@/lib/abdm/abhaAddressVerification";

export async function GET(req: Request) {
  try {
    const xToken =
      req.headers.get("x-token") ||
      req.headers.get("X-Token") ;

    if (!xToken) {
      return NextResponse.json(
        { error: "X_TOKEN_MISSING" },
        { status: 401 }
      );
    }

    const data = await getAbhaAddressProfile(
      xToken.replace(/^Bearer\s+/i, "").trim()
    );

    return NextResponse.json(data);

  } catch (err: any) {
    return NextResponse.json(
      {
        error: "ABDM_PROFILE_FETCH_FAILED",
        status: err?.status ?? 500,
        abdm: err?.abdm ?? null
      },
      { status: err?.status ?? 500 }
    );
  }
}
