import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).optional().transform((value) => value || "");

export const enquirySchema = z.object({
  type: z.enum(["product", "wholesale", "quote", "contact"]),
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  company: optionalText(120),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z.string().trim().min(7, "Enter a phone number with at least 7 characters.").max(30),
  product: optionalText(320),
  quantity: optionalText(80),
  message: z.string().trim().min(10, "Please add a little more detail (at least 10 characters).").max(3000),
  source: optionalText(100),
  website: z.string().max(0).optional(),
});

export const enquiryStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "in-progress", "responded", "closed"]),
});
