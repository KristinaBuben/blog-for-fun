"use client";

import { palette } from "@/theme/palette";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import TextField from "@mui/material/TextField";
import { useId, type ReactNode } from "react";
import {
  Controller,
  type Control,
  type FieldValues,
  type FieldPath,
} from "react-hook-form";

export type TextInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  endAdornment?: ReactNode;
  disabled?: boolean;
  sanitize?: (value: string) => string;
};

export default function TextInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  endAdornment,
  disabled,
  sanitize,
}: TextInputProps<T>) {
  const id = useId();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Box>
          <InputLabel
            htmlFor={id}
            sx={{
              mb: 0.75,
              fontSize: "13px",
              fontWeight: 600,
              color: palette.text?.primary,
            }}
          >
            {label}
          </InputLabel>
          <TextField
            id={id}
            name={field.name}
            value={field.value ?? ""}
            onChange={(event) => {
              const { value } = event.target;
              field.onChange(sanitize ? sanitize(value) : value);
            }}
            onBlur={field.onBlur}
            inputRef={field.ref}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
            disabled={disabled}
            fullWidth
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            slotProps={{ input: { endAdornment } }}
          />
        </Box>
      )}
    />
  );
}
