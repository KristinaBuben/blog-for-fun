import { z } from "zod";
import { baseSchema } from "@/lib/validation/baseSchema";

export const registerSchema = baseSchema.refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  },
);

export type RegisterValues = z.infer<typeof registerSchema>;
