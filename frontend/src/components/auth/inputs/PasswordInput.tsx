"use client";

import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import SvgIcon from "@mui/material/SvgIcon";
import { useState } from "react";
import type { FieldValues } from "react-hook-form";
import { type TextInputProps } from "./TextInput";
import { palette } from "@/theme/palette";
import TextInput from "./TextInput";

function EyeIcon({ enabled }: { enabled: boolean }) {
  return (
    <SvgIcon fontSize="small" viewBox="0 0 24 24">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {enabled && (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          d="M4 4l16 16"
        />
      )}
    </SvgIcon>
  );
}

export default function PasswordField<T extends FieldValues>(
  props: Omit<TextInputProps<T>, "type" | "endAdornment">,
) {
  const [visible, setVisible] = useState(false);

  return (
    <TextInput
      {...props}
      type={visible ? "text" : "password"}
      endAdornment={
        <InputAdornment position="end">
          <IconButton
            edge="end"
            size="small"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible((visible) => !visible)}
            onMouseDown={(event) => event.preventDefault()}
            sx={{ color: palette.text?.secondary }}
          >
            <EyeIcon enabled={visible} />
          </IconButton>
        </InputAdornment>
      }
    />
  );
}
