import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { Role } from "@vetpetcare/shared";
import { env } from "../config/env.js";
declare global { namespace Express { interface Request { user?: { id: string; role: Role; email: string } } } }
export function requireAuth(req: Request, res: Response, next: NextFunction) { const token = req.headers.authorization?.replace("Bearer ", ""); if (!token) return res.status(401).json({ error: "Missing bearer token" }); try { req.user = jwt.verify(token, env.JWT_SECRET) as Request["user"]; return next(); } catch { return res.status(401).json({ error: "Invalid token" }); } }
export function requireRole(...roles: Role[]) { return (req: Request, res: Response, next: NextFunction) => { if (!req.user || !roles.includes(req.user.role)) return res.status(403).json({ error: "Forbidden" }); next(); }; }
