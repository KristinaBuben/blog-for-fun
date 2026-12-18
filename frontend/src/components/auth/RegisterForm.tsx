"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import AuthCard from "./AuthCard";
import FormTextField from "./inputs/TextInput";
import PasswordField from "./inputs/PasswordInput";
import {
  registerSchema,
  RegisterValues,
} from "@/lib/validation/registerSchema";
import { palette } from "@/theme/palette";
import { RegisterError } from "@/features/auth/api/register";
import { useRegister } from "@/hooks/useRegister";
import { sanitizeName, sanitizePassword } from "@/lib/helpers/sanitization";

export default function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const { mutateAsync } = useRegister();

  const { control, handleSubmit, setError, formState } =
    useForm<RegisterValues>({
      resolver: zodResolver(registerSchema),
      mode: "onBlur",
      defaultValues: {
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      },
    });

  const onSubmit = async (values: RegisterValues) => {
    setServerError(null);

    try {
      await mutateAsync(values);
      router.replace("/");
    } catch (error) {
      if (error instanceof RegisterError && error.status === 409) {
        setError("email", {
          type: "server",
          message: error.message,
        });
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
          sanitize={sanitizeName}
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
          sanitize={sanitizePassword}
          label="Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
        />
        <PasswordField
          control={control}
          name="confirmPassword"
          sanitize={sanitizePassword}
          label="Confirm password"
          placeholder="Confirm your password"
          autoComplete="new-password"
        />

        {serverError && <Alert severity="error">{serverError}</Alert>}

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
