import z from "zod";
import {
  EMAIL_MESSAGE,
  EMAIL_REGEX,
  NAME_MESSAGE,
  NAME_REGEX,
  PASSWORD_MESSAGE,
  PASSWORD_REGEX,
} from "../constants/regEx";

export const baseSchema = z.object({
  username: z
    .string()
    .trim()
    .min(5, "Username name must contain 5–100 characters.")
    .max(100, "Username name must contain 5–100 characters.")
    .regex(NAME_REGEX, NAME_MESSAGE),

  email: z
    .string()
    .trim()
    .max(320, "Email must be at most 320 characters.")
    .regex(EMAIL_REGEX, EMAIL_MESSAGE)
    .transform((val) => val.toLowerCase()),

  password: z
    .string()
    .min(8, PASSWORD_MESSAGE)
    .max(25, PASSWORD_MESSAGE)
    .regex(PASSWORD_REGEX, PASSWORD_MESSAGE),

  confirmPassword: z.string().min(1, "Please confirm your password."),
});
