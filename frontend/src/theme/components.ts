import type { Components, Theme } from "@mui/material/styles";
import { colors } from "./colors";

export const RADIUS = 12;

export const components: Components<Omit<Theme, "components">> = {
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: RADIUS,
        backgroundColor: colors.white,
        fontSize: "16px",
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: colors.border,
          borderWidth: 1,
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: colors.borderHover,
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: colors.black,
          borderWidth: 1,
        },
        "&.Mui-error .MuiOutlinedInput-notchedOutline": {
          borderColor: colors.error,
        },
        "&.Mui-disabled": { backgroundColor: colors.disabledBg },
        "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
          borderColor: colors.disabledBorder,
        },
      },
      input: {
        padding: "13px 14px",
        "&::placeholder": { color: colors.placeholder, opacity: 1 },
      },
    },
  },
  MuiFormHelperText: {
    styleOverrides: {
      root: { marginLeft: 2, marginTop: 6, fontSize: "16px" },
    },
  },
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: {
        borderRadius: RADIUS,
        padding: "12px 20px",
        fontSize: "16px",
      },
      contained: {
        backgroundColor: colors.black,
        color: colors.white,
        "&:hover": { backgroundColor: colors.blackHover },
        "&.Mui-disabled": {
          backgroundColor: colors.disabledButton,
          color: colors.white,
        },
      },
    },
  },
  MuiCheckbox: {
    styleOverrides: {
      root: {
        color: colors.borderHover,
        "&.Mui-checked": { color: colors.border },
      },
    },
  },
  MuiLink: {
    defaultProps: { underline: "hover" },
    styleOverrides: { root: { color: colors.black, fontWeight: 600 } },
  },
};
