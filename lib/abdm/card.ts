// lib/abdm/card.ts
import axios from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";

export async function fetchAbhaCard(
  accessToken: string,
  xToken: string
) {
  const res = await axios.get(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/account/abha-card`,
    {
      headers: {
        ...abdmHeaders(accessToken),
        "X-Token": `Bearer ${xToken}`
      }
    }
  );

  return res.data;
}
