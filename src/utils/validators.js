import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .email("Invalid email"),

  password: z
    .string()
    .min(6, "Minimum 6 characters"),
});

export const signupSchema = z.object({
  fullname: z
    .string()
    .min(2, "Full name is required"),

  email: z
    .string()
    .email("Invalid email"),

  password: z
    .string()
    .min(6, "Minimum 6 characters"),
});