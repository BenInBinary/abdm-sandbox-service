import { NextResponse } from "next/server";
import { getAbhaAddressCard } from "@/lib/abdm/abhaAddressVerification";

export async function GET(req: Request) {
  try {
    const xToken = req.headers.get("x-token");
    if (!xToken) {
      return NextResponse.json(
        { error: "X_TOKEN_MISSING" },
        { status: 401 }
      );
    }

    const data = await getAbhaAddressCard(
      xToken.replace("Bearer", "").trim()
    );

    return NextResponse.json(data);

  } catch (err: any) {
    return NextResponse.json(
      {
        error: "ABDM_PHR_CARD_ACCESS_DENIED",
        status: err.status ?? 500,
        abdm: err.abdm,
        hint: "PHR card API is restricted to PHR-WEB apps only"
      },
      { status: err.status ?? 500 }
    );
  }
}
