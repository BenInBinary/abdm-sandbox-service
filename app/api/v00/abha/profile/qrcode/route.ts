// app/api/v00/abha/profile/qrcode/route.ts

import { NextResponse } from "next/server";
import { AxiosError } from "axios";
import { getAbhaAccountQrCode } from "@/lib/abdm/profile";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    const xTokenHeader = req.headers.get("x-token");

    if (!authHeader || !xTokenHeader) {
      return NextResponse.json(
        { error: "TOKEN_MISSING" },
        { status: 401 }
      );
    }

    const systemToken = authHeader.replace("Bearer", "").trim();
    const xToken = xTokenHeader.replace("Bearer", "").trim();

    const pngBuffer = await getAbhaAccountQrCode(systemToken, xToken);

    // ✅ SUCCESS → PNG
    return new NextResponse(pngBuffer, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-store"
      }
    });

  } catch (err) {
    if (err instanceof AxiosError) {
      const status = err.response?.status || 500;
      const parsedError = parseAbdmError(err.response?.data);

      // ✅ FAILURE → JSON
      return NextResponse.json(
        {
          error: "ABHA_QR_FETCH_FAILED",
          abdm: parsedError
        },
        { status }
      );
    }

    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500 }
    );
  }
}

/**
 * 🧠 Only for arraybuffer responses (QR APIs)
 */
function parseAbdmError(data: any) {
  try {
    if (data instanceof ArrayBuffer) {
      const text = Buffer.from(data).toString("utf-8");
      return JSON.parse(text);
    }

    if (Buffer.isBuffer(data)) {
      return JSON.parse(data.toString("utf-8"));
    }

    return data;
  } catch {
    return { raw: data };
  }
}
