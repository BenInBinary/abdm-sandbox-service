// lib/abdm/enrollment.ts
import axios from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";

/**
 * STEP 1: Request OTP (Aadhaar based)
 */
export async function requestEnrollmentOtp(
  accessToken: string,
  encryptedAadhaar: string
) {
  const payload = {
    txnId: "",
    scope: ["abha-enrol"],
    loginHint: "aadhaar",
    loginId: encryptedAadhaar,
    otpSystem: "aadhaar"
  };

  try {
    const res = await axios.post(
      `${ABDM.ABHA_BASE}/abha/api/v3/enrollment/request/otp`,
      payload,
      {
        headers: abdmHeaders(accessToken)
      }
    );

    return res.data; // { txnId, message }
  } catch (err: any) {
    throw err?.response?.data || err;
  }
}

/**
 * STEP 2: Verify OTP + Create ABHA (Combined as per ABDM)
 */
export async function enrolByAadhaar(
  accessToken: string,
  input: {
    txnId: string;
    otpValue: string;
    mobile?: string;
  }
) {
  const payload = {
    authData: {
      authMethods: ["otp"],
      otp: {
        txnId: input.txnId,
        otpValue: input.otpValue,
        ...(input.mobile && { mobile: input.mobile })
      }
    },
    consent: {
      code: "abha-enrollment",
      version: "1.4"
    }
  };

  try {
    const res = await axios.post(
      `${ABDM.ABHA_BASE}/abha/api/v3/enrollment/enrol/byAadhaar`,
      payload,
      {
        headers: abdmHeaders(accessToken)
      }
    );

    return res.data; // ABHA created response
  } catch (err: any) {
    throw err?.response?.data || err;
  }
}
