// lib/abdm/profile.ts
import axios from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";

export async function getPublicCertificate(token: string) {
  const res = await axios.get(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/public/certificate`,
    {
      headers: abdmHeaders(token)
    }
  );

  return res.data;
}
