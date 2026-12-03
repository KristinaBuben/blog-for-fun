import type { TypographyVariantsOptions } from "@mui/material/styles";

export const fontFamily = "var(--font-montserrat), sans-serif";

export const typography: TypographyVariantsOptions = {
  fontFamily,
  h1: { fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" },
  body1: { fontSize: "15px" },
  body2: { fontSize: "14px" },
  button: { textTransform: "none", fontWeight: 600 },
};
