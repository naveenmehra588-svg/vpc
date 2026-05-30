import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { createConsultationTokenContract } from "../services/video.service.js";

export const videoRouter = Router();

videoRouter.post("/:consultationId/token", requireAuth, (req, res) => {
  res.json(createConsultationTokenContract(req.params.consultationId));
});
