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
import { loginSchema, LoginValues } from "@/lib/validation/loginSchema";
import { palette } from "@/theme/palette";
import { useLogin } from "@/features/auth/mutations/useLogin";
import { sanitizePassword } from "@/lib/helpers/sanitization";
import { ApiError } from "@/lib/api/errors";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@mui/material";

export default function LoginForm() {
  const { control, handleSubmit, formState } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: { email: "", password: "" },
  });
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const { mutateAsync } = useLogin();

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);

    try {
      await mutateAsync(values);

      router.replace("/");
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setServerError("Invalid email or password");
        return;
      }

      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again.",
      );
    }
  };

  return (
    <AuthCard title="Welcome back">
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
      >
        <FormTextField
          control={control}
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="username"
        />
        <PasswordField
          control={control}
          name="password"
          sanitize={sanitizePassword}
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
        />
        {serverError && <Alert severity="error">{serverError}</Alert>}

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={formState.isSubmitting}
        >
          Log in
        </Button>

        <Typography
          variant="body2"
          color={palette.text?.secondary}
          align="center"
        >
          Don&apos;t have an account?{" "}
          <Link component={NextLink} href="/register">
            Sign up
          </Link>
        </Typography>
      </Box>
    </AuthCard>
  );
}
