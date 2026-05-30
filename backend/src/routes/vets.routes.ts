import { Router } from "express";
import { z } from "zod";
import { prisma } from "../config/prisma.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
export const vetsRouter = Router();
vetsRouter.get("/", async (_req, res) => res.json({ veterinarians: await prisma.veterinarian.findMany({ where: { approvalStatus: "APPROVED" }, include: { user: true } }) }));
vetsRouter.post("/onboarding", requireAuth, validate(z.object({ licenseNumber: z.string(), specialties: z.array(z.string()), bio: z.string(), kycUrl: z.string().url() })), async (req, res) => { const veterinarian = await prisma.veterinarian.create({ data: { userId: req.user!.id, ...req.body, approvalStatus: "PENDING" } }); res.status(201).json({ veterinarian }); });
vetsRouter.patch("/:id/approval", requireAuth, requireRole("ADMIN"), validate(z.object({ approvalStatus: z.enum(["APPROVED", "REJECTED", "PENDING"]) })), async (req, res) => res.json({ veterinarian: await prisma.veterinarian.update({ where: { id: req.params.id }, data: req.body }) }));
