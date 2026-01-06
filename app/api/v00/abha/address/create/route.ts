// app/api/abha/address/create/route.ts
import { NextResponse } from "next/server";
import { createAbhaAddress } from "@/lib/abdm/address";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json(
        { error: "Authorization token missing" },
        { status: 401 }
      );
    }

    const accessToken = authHeader.replace("Bearer", "").trim();

    const body = await req.json();
    const { txnId, abhaAddress } = body;

    if (!txnId || !abhaAddress) {
      return NextResponse.json(
        { error: "txnId and abhaAddress are required" },
        { status: 400 }
      );
    }

    const data = await createAbhaAddress(
      accessToken,
      txnId,
      abhaAddress
    );

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Failed to create ABHA address",
        details: err?.response?.data || err.message
      },
      { status: 500 }
    );
  }
}
