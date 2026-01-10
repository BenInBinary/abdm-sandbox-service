import { NextResponse } from "next/server";
import { decodeQrBase64 } from "@/lib/utils/qrDecoder";

export async function POST(req: Request) {
    try {
        const { qrImageBase64 } = await req.json();

        if (!qrImageBase64) {
            return NextResponse.json(
                { error: "QR_IMAGE_REQUIRED" },
                { status: 400 }
            );
        }

        // Reject very large base64 payload
        if (qrImageBase64.length > 5_000_000) {
            throw new Error("IMAGE_TOO_LARGE");
        }

        const data = await decodeQrBase64(qrImageBase64);

        return NextResponse.json({
            success: true,
            decoded: data
        });

    } catch (err: any) {
        return NextResponse.json(
            {
                error: "QR_DECODE_FAILED",
                message: err.message
            },
            { status: 500 }
        );
    }
}
