import { Router } from "express";
import { checkoutSchema } from "@vetpetcare/shared";
import { prisma } from "../config/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
export const ordersRouter = Router();
ordersRouter.get("/", requireAuth, async (req, res) => { const orders = await prisma.order.findMany({ where: { userId: req.user!.id }, include: { items: { include: { product: true } }, payment: true }, orderBy: { createdAt: "desc" } }); res.json({ orders }); });
ordersRouter.post("/checkout", requireAuth, validate(checkoutSchema), async (req, res) => { const order = await prisma.order.create({ data: { userId: req.user!.id, status: "PENDING", totalAmount: 0, items: { create: req.body.items.map((item: { productId: string; quantity: number }) => ({ productId: item.productId, quantity: item.quantity, unitPrice: 0 })) } } }); res.status(201).json({ order, next: "Create Razorpay order at /api/payments/razorpay-order" }); });
