// lib/utils/qr.ts
import jsQR from "jsqr";
import { Jimp } from "jimp";

/**
 * Decode QR from base64 image
 */
export async function decodeQrBase64(
  base64Image: string
): Promise<Record<string, any>> {

  const buffer = Buffer.from(
    base64Image.replace(/^data:image\/\w+;base64,/, ""),
    "base64"
  );

  const image = await Jimp.read(buffer);

  const { data, width, height } = image.bitmap;

  const code = jsQR(
    new Uint8ClampedArray(data),
    width,
    height
  );

  if (!code) {
    throw new Error("QR_CODE_NOT_FOUND");
  }

  try {
    return JSON.parse(code.data);
  } catch {
    return { raw: code.data };
  }
}
