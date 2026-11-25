import "server-only";
import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(200, "Email is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a subject.")
    .max(180, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(20, "Message should be at least 20 characters.")
    .max(4000, "Message is too long."),
  company: z.string().max(200).optional().default(""),
  _t: z.number().int().optional().default(0),
});

export type ContactInput = z.infer<typeof contactSchema>;