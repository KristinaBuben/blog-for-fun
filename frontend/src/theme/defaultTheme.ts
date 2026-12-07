"use client";

import { createTheme } from "@mui/material/styles";
import { components } from "./components";
import { palette } from "./palette";
import { typography } from "./typography";

export const radius = 12;

export const defaultTheme = createTheme({
  cssVariables: true,
  palette,
  shape: { borderRadius: radius },
  typography,
  components,
});
