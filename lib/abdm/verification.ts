// lib/abdm/verification.ts
import axios from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";

/**
 * STEP 1: Request Login OTP
 * (ABHA Number / Mobile / Aadhaar)
 */
export async function requestLoginOtp(
  accessToken: string,
  input: {
    loginId: string; // encrypted value
    loginHint: "abha-number" | "mobile" | "aadhaar";
    otpSystem: "aadhaar" | "abdm";
  }
) {
  const payload = {
    scope: [
      "abha-login",
      input.otpSystem === "aadhaar"
        ? "aadhaar-verify"
        : "mobile-verify"
    ],
    loginHint: input.loginHint,
    loginId: input.loginId,
    otpSystem: input.otpSystem
  };

  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/login/request/otp`,
    payload,
    { headers: abdmHeaders(accessToken) }
  );

  return res.data; // txnId
}

/**
 * STEP 2: Verify Login OTP
 */
export async function verifyLoginOtp(
  accessToken: string,
  input: {
    txnId: string;
    encryptedOtp: string;
    otpSystem: "aadhaar" | "abdm";
  }
) {
  const payload = {
    scope: [
      "abha-login",
      input.otpSystem === "aadhaar"
        ? "aadhaar-verify"
        : "mobile-verify"
    ],
    authData: {
      authMethods: ["otp"],
      otp: {
        txnId: input.txnId,
        otpValue: input.encryptedOtp
      }
    }
  };

  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/profile/login/verify`,
    payload,
    { headers: abdmHeaders(accessToken) }
  );

  return res.data; // tokens + accounts
}
