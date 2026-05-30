import "dotenv/config";
import { z } from "zod";
const envSchema = z.object({ NODE_ENV: z.string().default("development"), PORT: z.coerce.number().default(4000), DATABASE_URL: z.string().min(1), JWT_SECRET: z.string().min(16), FRONTEND_URL: z.string().default("http://localhost:3000"), RAZORPAY_KEY_ID: z.string().optional(), RAZORPAY_KEY_SECRET: z.string().optional(), CLOUDINARY_CLOUD_NAME: z.string().optional(), CLOUDINARY_API_KEY: z.string().optional(), CLOUDINARY_API_SECRET: z.string().optional(), AGORA_APP_ID: z.string().optional(), AGORA_APP_CERTIFICATE: z.string().optional() });
export const env = envSchema.parse(process.env);
