import { Router } from "express";
import { productFilterSchema } from "@vetpetcare/shared";
import { prisma } from "../config/prisma.js";
export const productsRouter = Router();
productsRouter.get("/", async (req, res) => { const filters = productFilterSchema.parse(req.query); const products = await prisma.product.findMany({ where: { isActive: true, name: filters.q ? { contains: filters.q, mode: "insensitive" } : undefined, category: filters.category ? { slug: filters.category } : undefined, prescriptionRequired: filters.prescriptionRequired }, include: { category: true, reviews: true }, take: 24, skip: (filters.page - 1) * 24 }); res.json({ products }); });
productsRouter.get("/:slug", async (req, res) => { const product = await prisma.product.findUnique({ where: { slug: req.params.slug }, include: { category: true, reviews: true } }); if (!product) return res.status(404).json({ error: "Product not found" }); res.json({ product }); });
