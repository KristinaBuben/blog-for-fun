import type { ReactNode } from "react";
import Container from "@mui/material/Container";
import AuthGuard from "@/components/auth/AuthGuard";
import AppHeader from "@/components/layout/AppHeader";

export const instant = false;

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <AppHeader />
      <Container
        component="main"
        maxWidth="md"
        sx={{ py: 4, flex: 1, display: "flex", flexDirection: "column" }}
      >
        {children}
      </Container>
    </AuthGuard>
  );
}
