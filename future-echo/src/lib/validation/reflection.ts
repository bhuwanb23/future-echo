import { z } from "zod";

export const dreamSchema = z
  .string()
  .trim()
  .min(1, "The Observatory needs something to work with.")
  .min(10, "Tell us a little more.")
  .max(200, "Keep it under 200 characters.");

export const fearSchema = z
  .string()
  .trim()
  .min(1, "The Observatory needs something to work with.")
  .min(3, "Tell us a little more.")
  .max(200, "Keep it under 200 characters.");

export const pathSchema = z.enum(["Student", "Professional", "Builder", "Creator", "Explorer"]);
export const habitSchema = z.enum(["Building", "Learning", "Reflecting", "Connecting", "Avoiding"]);
export const ageSchema = z.enum(["18-24", "25-34", "35-49", "50+"]);
