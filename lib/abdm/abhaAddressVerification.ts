// lib/abdm/abhaAddressVerification.ts
import axios, { AxiosError } from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";

/**
 * STEP 0: Search Auth Methods (optional but recommended)
 */
export async function searchAbhaAddressAuthMethods(
  accessToken: string,
  encryptedAbhaAddress: string
) {
  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/phr/web/login/abha/search`,
    { abhaAddress: encryptedAbhaAddress },
    { headers: abdmHeaders(accessToken) }
  );

  return res.data;
}

/**
 * STEP 1: Request OTP (ABHA Address)
 */
export async function requestAbhaAddressOtp(
  accessToken: string,
  otpSystem: string,
  encryptedAbhaAddress: string
) {
  const payload = {
    scope: ["abha-address-login", otpSystem == "abdm" ? "mobile-verify" : "aadhaar-verify"],
    loginHint: "abha-address",
    loginId: encryptedAbhaAddress,
    otpSystem: otpSystem // "abdm" or "aadhaar"
  };

  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/phr/web/login/abha/request/otp`,
    payload,
    { headers: abdmHeaders(accessToken) }
  );

  return res.data; // txnId + custom OTP message
}

/**
 * STEP 2: Verify OTP
 */
export async function verifyAbhaAddressOtp(
  accessToken: string,          // 🔑 gateway token
  txnId: string,
  otpSystem: "abdm" | "mobile",
  encryptedOtp: string
) {
  const payload = {
    scope: [
      "abha-address-login",
      otpSystem === "abdm" ? "mobile-verify" : "mobile-verify"
    ],
    authData: {
      authMethods: ["otp"],
      otp: {
        txnId,
        otpValue: encryptedOtp
      }
    }
  };

  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/phr/web/login/abha/verify`,
    payload,
    { headers: abdmHeaders(accessToken) } // ✅ REQUIRED
  );

  return res.data;
}

/**
 * STEP 3: Get ABHA Address Profile
 */
export async function getAbhaAddressProfile(xToken: string) {
  try {
    const res = await axios.get(
      `${ABDM.ABHA_BASE}/abha/api/v3/phr/web/login/profile/abha-profile`,
      {
        headers: {
          "X-Token": `Bearer ${xToken}`
        }
      }
    );

    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      throw {
        status: err.response?.status ?? 500,
        abdm: err.response?.data ?? null
      };
    }

    throw err;
  }
}

/**
 * STEP 4: Get ABHA Card
 */
export async function getAbhaAddressCard(xToken: string) {
  try {
    const res = await axios.get(
      `${ABDM.ABHA_BASE}/abha/api/v3/phr/web/login/profile/abha/phr-card`,
      {
        headers: {
          "X-Token": `Bearer ${xToken}`
        }
      }
    );

    return res.data;

  } catch (err) {
    if (err instanceof AxiosError) {
      throw {
        status: err.response?.status ?? 500,
        abdm: err.response?.data ?? null
      };
    }
    throw err;
  }
}
