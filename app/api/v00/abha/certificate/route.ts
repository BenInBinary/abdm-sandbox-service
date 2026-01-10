// app/api/abha/certificate/route.ts
import { NextResponse } from "next/server";
import { getPublicCertificate } from "@/lib/abdm/certificate";

export async function GET(req: Request) {
  try {
    // ✅ Token SYSTEM se aayega (Postman header)
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json(
        { error: "Authorization token missing" },
        { status: 401 }
      );
    }

    const token = authHeader.replace("Bearer ", "").trim();

    const data = await getPublicCertificate(token);

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Failed to fetch public certificate",
        details: err?.response?.data || err.message
      },
      { status: 500 }
    );
  }
}
