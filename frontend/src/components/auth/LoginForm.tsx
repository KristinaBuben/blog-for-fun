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

export default function LoginForm() {
  const { control, handleSubmit, formState } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = () => {};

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
          autoComplete="email"
        />
        <PasswordField
          control={control}
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
        />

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
