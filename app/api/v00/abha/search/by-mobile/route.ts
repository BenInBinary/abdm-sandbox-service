import { NextResponse } from "next/server";
import { searchAbhaByMobile } from "@/lib/abdm/abhaSearch";

export async function POST(req: Request) {
  try {
    const auth = req.headers.get("authorization");
    if (!auth) {
      return NextResponse.json({ error: "AUTH_TOKEN_MISSING" }, { status: 401 });
    }

    const { encryptedMobile } = await req.json();
    if (!encryptedMobile) {
      return NextResponse.json(
        { error: "ENCRYPTED_MOBILE_REQUIRED" },
        { status: 400 }
      );
    }

    const data = await searchAbhaByMobile(
      auth.replace("Bearer", "").trim(),
      encryptedMobile
    );

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "ABHA_SEARCH_FAILED",
        abdm: err?.abdm
      },
      { status: err?.status ?? 500 }
    );
  }
}
