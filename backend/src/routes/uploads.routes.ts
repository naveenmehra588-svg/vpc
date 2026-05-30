import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middleware/auth.js";
import { buildPendingCloudinaryUpload } from "../services/upload.service.js";

export const uploadsRouter = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } });

uploadsRouter.post("/medical-record", requireAuth, upload.single("file"), (req, res) => {
  res.status(201).json(buildPendingCloudinaryUpload({ originalName: req.file?.originalname, folder: "medical-records" }));
});
