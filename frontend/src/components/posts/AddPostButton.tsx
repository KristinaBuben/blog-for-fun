"use client";

import Fab from "@mui/material/Fab";
import Tooltip from "@mui/material/Tooltip";
import { AddIcon } from "@/components/icons";
import { colors } from "@/theme/colors";

export default function AddPostButton() {
  return (
    <Tooltip title="Add new post" placement="top" arrow>
      <Fab
        aria-label="Add new post"
        sx={{
          width: 72,
          height: 72,
          backgroundColor: "transparent",
          color: colors.borderHover,
          border: `1.5px solid ${colors.border}`,
          boxShadow: "none",
          transition:
            "background-color 150ms, border-color 150ms, color 150ms, transform 150ms",
          "&:hover": {
            backgroundColor: colors.disabledBg,
            borderColor: colors.borderHover,
            color: colors.textSecondary,
            transform: "scale(1.05)",
          },
          "&:active": { boxShadow: "none" },
          "&.Mui-focusVisible": {
            outline: `2px solid ${colors.black}`,
            outlineOffset: 3,
          },
        }}
      >
        <AddIcon sx={{ fontSize: 36 }} />
      </Fab>
    </Tooltip>
  );
}
