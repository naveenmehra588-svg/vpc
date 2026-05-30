import { Router } from "express";
import { prescriptionSchema } from "@vetpetcare/shared";
import { prisma } from "../config/prisma.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
export const prescriptionsRouter = Router();
prescriptionsRouter.post("/", requireAuth, requireRole("VET", "ADMIN"), validate(prescriptionSchema), async (req, res) => { const prescription = await prisma.prescription.create({ data: { consultationId: req.body.consultationId, diagnosis: req.body.diagnosis, medicines: req.body.medicines, followUpAt: req.body.followUpAt } }); res.status(201).json({ prescription, pdfUrl: `/api/prescriptions/${prescription.id}/download` }); });
prescriptionsRouter.get("/:id/download", requireAuth, (_req, res) => res.json({ url: "https://storage.example/prescription.pdf" }));
