import axios from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";

export async function verifyAbhaUser(
  accessToken: string,
  input: {
    abhaNumber: string;
    txnId?: string | null;
    tToken: string;
  }
) {
  const payload = {
    ABHANumber: input.abhaNumber,
    txnId: input.txnId ?? null
  };

  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/login/verify/user`,
    payload,
    {
      headers: {
        ...abdmHeaders(accessToken),
        "T-token": `Bearer ${input.tToken}`
      }
    }
  );

  return res.data;
}


export async function requestOtpForAbhaIndex(
  token: string,
  input: {
    encryptedIndex: string;
    txnId: string;
  }
) {
  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/login/request/otp`,
    {
      scope: ["abha-login", "search-abha", "mobile-verify"],
      loginHint: "index",     // ✅ correct
      loginId: input.encryptedIndex,
      otpSystem: "abdm",
      txnId: input.txnId
    },
    { headers: abdmHeaders(token) }
  );

  return res.data;
}


export async function verifyLoginOtp(
  token: string,
  input: {
    txnId: string;
    encryptedOtp: string;
  }
) {
  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/login/verify`,
    {
      scope: ["abha-login", "mobile-verify"],
      authData: {
        authMethods: ["otp"],
        otp: {
          txnId: input.txnId,
          otpValue: input.encryptedOtp
        }
      }
    },
    { headers: abdmHeaders(token) }
  );

  return res.data; // 🎯 USER TOKEN HERE
}
