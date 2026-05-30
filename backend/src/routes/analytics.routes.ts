import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
export const analyticsRouter = Router();
analyticsRouter.get("/admin", requireAuth, requireRole("ADMIN"), (_req, res) => res.json({ revenue: 1840000, orders: 1240, consultations: 820, conversionRate: 8.7 }));
analyticsRouter.get("/vet", requireAuth, requireRole("VET", "ADMIN"), (_req, res) => res.json({ earnings: 42000, sessions: 118, rating: 4.9 }));
