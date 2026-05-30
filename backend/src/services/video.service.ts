import { env } from "../config/env.js";

export function createConsultationTokenContract(consultationId: string) {
  return {
    appId: env.AGORA_APP_ID,
    channel: consultationId,
    token: "dev-token-replace-with-agora-token-service",
    expiresIn: 3600,
    provider: "AGORA_WEBRTC_READY",
  };
}
