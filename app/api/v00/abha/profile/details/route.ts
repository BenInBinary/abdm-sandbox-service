import { NextResponse } from "next/server";
import { AxiosError } from "axios";
import { getAbhaAccountProfile } from "@/lib/abdm/profile";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    const xTokenHeader = req.headers.get("x-token");

    if (!authHeader) {
      return NextResponse.json(
        { error: "AUTHORIZATION_MISSING" },
        { status: 401 }
      );
    }

    if (!xTokenHeader) {
      return NextResponse.json(
        { error: "X_TOKEN_MISSING" },
        { status: 401 }
      );
    }

    const systemToken = authHeader.replace("Bearer", "").trim();
    const xToken = xTokenHeader.replace("Bearer", "").trim();

    const data = await getAbhaAccountProfile(systemToken, xToken);

    return NextResponse.json(data);

  } catch (err) {
    if (err instanceof AxiosError) {
      return NextResponse.json(
        {
          error: "ABHA_PROFILE_FETCH_FAILED",
          status: err.response?.status,
          abdm: err.response?.data
        },
        { status: err.response?.status || 500 }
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
