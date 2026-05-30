import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createRazorpayOrder, verifyRazorpaySignature } from "../services/payments.service.js";

export const paymentsRouter = Router();

const razorpayOrderSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().default("INR"),
  receipt: z.string(),
});

const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
});

paymentsRouter.post("/razorpay-order", requireAuth, validate(razorpayOrderSchema), async (req, res) => {
  try {
    const order = await createRazorpayOrder(req.body);
    res.json({ order });
  } catch (error) {
    res.status(503).json({ error: error instanceof Error ? error.message : "Payment provider unavailable" });
  }
});

paymentsRouter.post("/verify", requireAuth, validate(verifyPaymentSchema), (req, res) => {
  res.json({ verified: verifyRazorpaySignature(req.body) });
});
