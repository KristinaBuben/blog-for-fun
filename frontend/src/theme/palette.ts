import type { PaletteOptions } from "@mui/material/styles";
import { colors } from "./colors";

export const palette: PaletteOptions = {
  primary: { main: colors.black, contrastText: colors.white },
  error: { main: colors.error },
  text: { primary: colors.black, secondary: colors.textSecondary },
  background: { default: colors.white },
  divider: colors.border,
};
