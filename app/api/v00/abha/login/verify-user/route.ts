// app/api/v00/abha/login/verify-user/route.ts
import { NextResponse } from "next/server";
import { AxiosError } from "axios";
import { verifyAbhaUser } from "@/lib/abdm/login";

export async function POST(req: Request) {
  try {
    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json(
        { error: "AUTH_MISSING" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { abhaNumber, txnId, tToken } = body;

    if (!abhaNumber || !tToken) {
      return NextResponse.json(
        {
          error: "INVALID_REQUEST",
          message: "abhaNumber and tToken are required"
        },
        { status: 400 }
      );
    }

    const data = await verifyAbhaUser(
      auth.replace("Bearer", "").trim(),
      {
        abhaNumber,
        txnId: txnId ?? null,
        tToken
      }
    );

    return NextResponse.json(data);
  } catch (err) {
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
