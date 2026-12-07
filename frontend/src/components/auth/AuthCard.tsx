import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export default function AuthCard({ title, children }: Props) {
  return (
    <Box sx={{ width: "100%", maxWidth: 400 }}>
      <Box sx={{ mb: 4 }}>
        <Typography component="h1" variant="h1" sx={{ mb: 1 }}>
          {title}
        </Typography>
      </Box>
      {children}
    </Box>
  );
}
