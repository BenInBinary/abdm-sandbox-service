// lib/abdm/address.ts
import axios from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";

/**
 * STEP 1: Get ABHA Address Suggestions
 */
export async function getAbhaAddressSuggestions(
  accessToken: string,
  txnId: string
) {
  const res = await axios.get(
    `${ABDM.ABHA_BASE}/abha/api/v3/enrollment/enrol/suggestion`,
    {
      headers: {
        ...abdmHeaders(accessToken),
        "Transaction_Id": txnId   // ✅ CORRECT
      }
    }
  );

  return res.data;
}

/**
 * STEP 2: Create ABHA Address
 */
export async function createAbhaAddress(
  accessToken: string,
  txnId: string,
  abhaAddress: string
) {
  const payload = {
    txnId,
    abhaAddress,
    preferred: 1
  };

  const res = await axios.post(
    `${ABDM.ABHA_BASE}/abha/api/v3/enrollment/enrol/abha-address`,
    payload,
    {
      headers: abdmHeaders(accessToken)
    }
  );

  return res.data;
}
