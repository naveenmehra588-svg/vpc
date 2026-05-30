import { Router } from "express";
import { prisma } from "../config/prisma.js";
export const blogsRouter = Router();
blogsRouter.get("/", async (_req, res) => res.json({ blogs: await prisma.blog.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } }) }));
blogsRouter.get("/:slug", async (req, res) => { const blog = await prisma.blog.findUnique({ where: { slug: req.params.slug } }); if (!blog) return res.status(404).json({ error: "Blog not found" }); res.json({ blog }); });
