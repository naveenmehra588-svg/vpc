import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
export const notificationsRouter = Router();
notificationsRouter.get("/", requireAuth, (_req, res) => res.json({ notifications: [] }));
notificationsRouter.post("/push/subscribe", requireAuth, (_req, res) => res.status(201).json({ ok: true }));
