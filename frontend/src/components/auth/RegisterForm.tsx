"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { useForm } from "react-hook-form";
import AuthCard from "./AuthCard";
import FormTextField from "./inputs/TextInput";
import PasswordField from "./inputs/PasswordInput";
import {
  registerSchema,
  RegisterValues,
} from "@/lib/validation/registerSchema";
import { palette } from "@/theme/palette";

export default function RegisterForm() {
  const { control, handleSubmit, formState } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = () => {};

  return (
    <AuthCard title="Create your account">
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
      >
        <FormTextField
          control={control}
          name="username"
          label="Username"
          placeholder="User name"
          autoComplete="username"
        />
        <FormTextField
          control={control}
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
        />
        <PasswordField
          control={control}
          name="password"
          label="Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
        />
        <PasswordField
          control={control}
          name="confirmPassword"
          label="Confirm password"
          placeholder="Confirm your password"
          autoComplete="new-password"
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={formState.isSubmitting}
        >
          Create account
        </Button>

        <Typography
          variant="body2"
          color={palette.text?.secondary}
          align="center"
        >
          Already have an account?{" "}
          <Link component={NextLink} href="/login">
            Log in
          </Link>
        </Typography>
      </Box>
    </AuthCard>
  );
}
