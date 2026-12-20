"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import UserMenu from "./UserMenu";
import { colors } from "@/theme/colors";

export default function AppHeader() {
  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        backgroundColor: colors.white,
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <Box
        sx={{
          height: 72,
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 2, sm: 4 },
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box
          component={NextLink}
          href="/"
          aria-label="Blog for fun — home"
          sx={{
            color: colors.black,
            textDecoration: "none",
          }}
        >
          <Typography
            component="span"
            sx={{ fontWeight: 700, fontSize: 20, letterSpacing: "-0.02em" }}
          >
            Blog for fun
          </Typography>
        </Box>

        <UserMenu />
      </Box>
    </Box>
  );
}
