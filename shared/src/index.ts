import { z } from "zod";
export const roles = ["CUSTOMER", "VET", "ADMIN", "SUPPORT"] as const;
export const appointmentStatuses = ["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED", "REJECTED"] as const;
export const consultationModes = ["CHAT", "AUDIO", "VIDEO", "EMERGENCY"] as const;
export const createAppointmentSchema = z.object({ petId: z.string().min(1), veterinarianId: z.string().optional(), mode: z.enum(consultationModes), startsAt: z.coerce.date(), symptoms: z.string().min(10) });
export const productFilterSchema = z.object({ q: z.string().optional(), category: z.string().optional(), prescriptionRequired: z.coerce.boolean().optional(), minPrice: z.coerce.number().optional(), maxPrice: z.coerce.number().optional(), page: z.coerce.number().default(1) });
export const checkoutSchema = z.object({ items: z.array(z.object({ productId: z.string(), quantity: z.number().int().positive() })), couponCode: z.string().optional(), addressId: z.string().min(1) });
export const prescriptionSchema = z.object({ consultationId: z.string(), diagnosis: z.string().min(3), medicines: z.array(z.object({ name: z.string(), dosage: z.string(), duration: z.string(), instructions: z.string().optional() })), followUpAt: z.coerce.date().optional() });
export type Role = (typeof roles)[number];
