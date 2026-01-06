// app/api/abha/address/suggestions/route.ts
import { NextResponse } from "next/server";
import { getAbhaAddressSuggestions } from "@/lib/abdm/address";

export async function GET(req: Request) {
  try {
    // 🔐 Authorization token
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json(
        { error: "Authorization token missing" },
        { status: 401 }
      );
    }
    const accessToken = authHeader.replace("Bearer", "").trim();

    // ✅ txnId MUST come from header
    const txnId = req.headers.get("transaction_id");
    if (!txnId) {
      return NextResponse.json(
        { error: "Transaction_Id header missing" },
        { status: 400 }
      );
    }

    const data = await getAbhaAddressSuggestions(accessToken, txnId);
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Failed to fetch ABHA address suggestions",
        details: err?.response?.data || err.message
      },
      { status: 500 }
    );
  }
}
