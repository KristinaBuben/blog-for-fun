"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { useMe } from "@/features/auth/queries/useMe";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: user, isPending, isError } = useMe();

  const isGuest = !isPending && !isError && !user;

  useEffect(() => {
    if (isGuest) {
      router.replace(`/login?from=${encodeURIComponent(pathname)}`);
    }
  }, [isGuest, router, pathname]);

  if (isError) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">Server is unavailable. Try again later.</Alert>
      </Box>
    );
  }

  if (isPending || isGuest) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return children;
}
