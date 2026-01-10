import axios from "axios";
import { ABDM } from "./config";
import { randomUUID } from "crypto";
import { abdmHeaders } from "./headers";

/**
 * Fetch ABHA account profile
 */
export async function getAbhaAccountProfile(
  systemToken: string,
  xToken: string
) {
  const res = await axios.get(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/account`,
    {
      headers: {
        Authorization: `Bearer ${systemToken}`,
        "X-token": `Bearer ${xToken}`,
        "REQUEST-ID": randomUUID(),
        "TIMESTAMP": new Date().toISOString()
      }
    }
  );

  return res.data;
}

/**
 * Fetch ABHA Account QR Code
 */
export async function getAbhaAccountQrCode(
  systemToken: string,
  xToken: string
) {
  const res = await axios.get(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/account/qrCode`,
    {
      responseType: "arraybuffer", // 🔴 MOST IMPORTANT
      headers: {
        ...abdmHeaders(systemToken),
        "X-token": `Bearer ${xToken}`
      }
    }

  );
  
  return res.data; // Buffer (PNG)
}