import { Router } from "express";
import { z } from "zod";
import { prisma } from "../config/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
export const reviewsRouter = Router();
reviewsRouter.post("/", requireAuth, validate(z.object({ productId: z.string().optional(), veterinarianId: z.string().optional(), rating: z.number().min(1).max(5), comment: z.string().optional() })), async (req, res) => res.status(201).json({ review: await prisma.review.create({ data: { ...req.body, userId: req.user!.id } }) }));
