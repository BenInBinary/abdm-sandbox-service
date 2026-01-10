// lib/abdm/abhaSearch.ts
import axios from "axios";
import { ABDM } from "./config";
import { abdmHeaders } from "./headers";
import { AxiosError } from "axios";

export async function searchAbhaByMobile(
  token: string,
  encryptedMobile: string
) {
  try {
    const res = await axios.post(
      `${ABDM.ABHA_BASE}/abha/api/v3/profile/account/abha/search`,
      {
        scope: ["search-abha"],
        mobile: encryptedMobile
      },
      {
        headers: {
          ...abdmHeaders(token)
          // BENEFIT_NAME only for govt → skip safely
        }
      }
    );

    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      throw {
        status: err.response?.status ?? 500,
        abdm: err.response?.data
      };
    }
    throw err;
  }
}
