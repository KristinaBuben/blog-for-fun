import z from "zod";
import { baseSchema } from "./baseSchema";

export const loginSchema = baseSchema.omit({
  username: true,
  confirmPassword: true,
});

export type LoginValues = z.infer<typeof loginSchema>;
