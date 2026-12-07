import {
  NAME_ALLOWED_CHARS_REGEX,
  PASSWORD_ALLOWED_CHARS_REGEX,
} from "../constants/regEx";

export function sanitizeName(value: string): string {
  if (!value) return "";

  return value
    .replace(NAME_ALLOWED_CHARS_REGEX, "")
    .replace(/^\s+/, "")
    .replace(/\s+$/, "")
    .slice(0, 100);
}

export function sanitizePassword(value: string): string {
  if (!value) return "";

  return value.replace(PASSWORD_ALLOWED_CHARS_REGEX, "").slice(0, 25);
}
