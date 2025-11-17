import { z } from "zod";

export const demoFormSchema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  companyInfo: z.string().max(500, "Company info must be less than 500 characters").optional(),
});

export type DemoFormData = z.infer<typeof demoFormSchema>;
