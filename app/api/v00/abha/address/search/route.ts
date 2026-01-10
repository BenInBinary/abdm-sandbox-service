import { NextResponse } from "next/server";
import { AxiosError } from "axios";
import { searchAbhaAddressAuthMethods } from "@/lib/abdm/abhaAddressVerification";

export async function POST(req: Request) {
  try {
    // 1️⃣ Authorization
    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json(
        { error: "AUTH_MISSING" },
        { status: 401 }
      );
    }

    // 2️⃣ Body
    const body = await req.json();
    const { abhaAddress } = body;

    if (!abhaAddress) {
      return NextResponse.json(
        { error: "ABHA_ADDRESS_REQUIRED" },
        { status: 400 }
      );
    }

    // 3️⃣ Call ABDM
    const data = await searchAbhaAddressAuthMethods(
      auth.replace("Bearer", "").trim(),
      abhaAddress
    );

    // 4️⃣ Success
    return NextResponse.json(data);

  } catch (err) {
    // 🔥 ABDM / Axios error handling
    if (err instanceof AxiosError) {
      return NextResponse.json(
        {
          error: "ABDM_REQUEST_FAILED",
          status: err.response?.status,
          abdm: err.response?.data ?? null
        },
        {
          status: err.response?.status ?? 500
        }
      );
    }

    // 🔥 Unknown error
    return NextResponse.json(
      {
        error: "INTERNAL_SERVER_ERROR",
        message: (err as Error).message
      },
      { status: 500 }
    );
  }
}
