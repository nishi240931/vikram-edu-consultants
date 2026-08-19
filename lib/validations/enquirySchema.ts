import { z } from "zod";

export const STUDY_INTEREST_OPTIONS = [
  "Undergraduate",
  "Master's",
  "MBA",
  "Engineering",
  "Computer Science / IT",
  "Data Science / AI",
  "Business / Management",
  "Healthcare",
  "Other",
] as const;

export const DESTINATION_OPTIONS = [
  "Not Sure",
  "USA",
  "UK",
  "Europe",
  "Australia",
  "Ireland",
  "South Korea",
  "Japan",
  "New Zealand",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be under 100 characters" }),
  phone: z
    .string()
    .trim()
    .min(10, { message: "Please enter a valid 10-digit WhatsApp number" })
    .max(15, { message: "WhatsApp number must be under 15 digits" })
    .regex(/^[0-9+\s-()]{10,15}$/, { message: "Please enter a valid phone/WhatsApp number" }),
  studyInterest: z.enum(STUDY_INTEREST_OPTIONS, {
    errorMap: () => ({ message: "Please select what you want to study" }),
  }),
  country: z.enum(DESTINATION_OPTIONS, {
    errorMap: () => ({ message: "Please select a country preference" }),
  }).default("Not Sure"),
  email: z
    .string()
    .trim()
    .min(1, { message: "Please enter your email address" })
    .email({ message: "Please enter a valid email address" })
    .max(150, { message: "Email address must be under 150 characters" }),
  message: z.string().trim().max(1000).optional(),
  source: z.string().optional().default("hero_counselling"),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;
