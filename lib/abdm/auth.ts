// lib/abdm/auth.ts
import axios from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";

export async function createGatewaySession() {
  const res = await axios.post(
    `${ABDM.GATEWAY_BASE}/api/hiecm/gateway/v3/sessions`,
    {
      clientId: process.env.ABDM_CLIENT_ID,
      clientSecret: process.env.ABDM_CLIENT_SECRET,
      grantType: "client_credentials"
    },
    { headers: abdmHeaders() }
  );

  return res.data; // accessToken, expiresIn
}
