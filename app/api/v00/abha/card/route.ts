// app/api/abha/card/route.ts
import { NextResponse } from "next/server";
import { fetchAbhaCard } from "@/lib/abdm/card";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    const xTokenHeader = req.headers.get("x-token");

    if (!authHeader || !xTokenHeader) {
      return NextResponse.json(
        { error: "Authorization or X-Token missing" },
        { status: 401 }
      );
    }

    const accessToken = authHeader.replace("Bearer", "").trim();
    const xToken = xTokenHeader.replace("Bearer", "").trim();

    const data = await fetchAbhaCard(accessToken, xToken);
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Failed to fetch ABHA card",
        details: err?.response?.data || err.message
      },
      { status: 500 }
    );
  }
}
