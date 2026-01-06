// lib/abdm/headers.ts
import { randomUUID } from "crypto";
import { ABDM } from "./config";

export function abdmHeaders(token?: string) {
  return {
    "Content-Type": "application/json",
    "REQUEST-ID": randomUUID(),
    "TIMESTAMP": new Date().toISOString(),
    "X-CM-ID": ABDM.CM_ID,
    ...(token && { Authorization: `Bearer ${token}` })
  };
}
