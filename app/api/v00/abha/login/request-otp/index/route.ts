import { NextResponse } from "next/server";
import { AxiosError } from "axios";
import { requestOtpForAbhaIndex } from "@/lib/abdm/login";

export async function POST(req: Request) {
  try {
    const auth = req.headers.get("authorization");
    const { encryptedIndex, txnId } = await req.json();

    if (!auth || !encryptedIndex || !txnId) {
      return NextResponse.json(
        { error: "INVALID_REQUEST" },
        { status: 400 }
      );
    }

    const data = await requestOtpForAbhaIndex(
      auth.replace("Bearer", "").trim(),
      { encryptedIndex, txnId }
    );

    return NextResponse.json(data);

  } catch (err) {
    if (err instanceof AxiosError) {
      return NextResponse.json(
        {
          error: "ABDM_REQUEST_FAILED",
          status: err.response?.status,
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
