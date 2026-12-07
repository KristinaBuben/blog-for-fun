import type { ReactNode } from "react";
import Container from "@mui/material/Container";
import AuthGuard from "@/components/auth/AuthGuard";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <Container component="main" maxWidth="md" sx={{ py: 4, flex: 1 }}>
        {children}
      </Container>
    </AuthGuard>
  );
}
