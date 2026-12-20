"use client";

import { useId, useState, type KeyboardEvent } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Grow from "@mui/material/Grow";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import Paper from "@mui/material/Paper";
import Popper from "@mui/material/Popper";
import Typography from "@mui/material/Typography";
import {
  AccountIcon,
  ChevronDownIcon,
  DeleteIcon,
  LogoutIcon,
} from "@/components/icons";
import { useCurrentUser } from "@/features/auth/queries/useMe";
import { useLogout } from "@/features/auth/mutations/useLogout";
import { colors } from "@/theme/colors";
import { RADIUS } from "@/theme/components";

export default function UserMenu() {
  const { user } = useCurrentUser();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const menuId = useId();

  if (!user) return null;

  const close = () => setOpen(false);

  const handleMenuKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" || event.key === "Tab") {
      event.preventDefault();
      close();
      anchorEl?.focus();
    }
  };

  const handleLogout = () => {
    close();
    logout();
  };

  const handleDeleteAccount = () => {
    close();
  };

  return (
    <Box
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      sx={{ position: "relative" }}
    >
      <ButtonBase
        ref={setAnchorEl}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 1.5,
          py: 1,
          borderRadius: `${RADIUS}px`,
          transition: "background-color 150ms",
          "&:hover, &[aria-expanded='true']": {
            backgroundColor: colors.disabledBg,
          },
          "&.Mui-focusVisible": {
            outline: `2px solid ${colors.black}`,
            outlineOffset: 2,
          },
        }}
      >
        <AccountIcon sx={{ fontSize: 32, color: colors.black }} />
        <Typography
          component="span"
          sx={{
            fontWeight: 600,
            maxWidth: { xs: 120, sm: 220 },
          }}
        >
          {user.name}
        </Typography>
        <ChevronDownIcon
          sx={{
            fontSize: 20,
            color: colors.textSecondary,
            transition: "transform 150ms",
            transform: open ? "rotate(180deg)" : "none",
          }}
        />
      </ButtonBase>

      <Popper
        open={open}
        anchorEl={anchorEl}
        placement="bottom-end"
        transition
        disablePortal
        sx={{ zIndex: (theme) => theme.zIndex.modal }}
      >
        {({ TransitionProps }) => (
          <Grow {...TransitionProps} style={{ transformOrigin: "right top" }}>
            <Box sx={{ pt: 1 }}>
              <Paper
                elevation={0}
                sx={{
                  minWidth: 200,
                  border: `1px solid ${colors.border}`,
                  borderRadius: `${RADIUS}px`,
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                  overflow: "hidden",
                }}
              >
                <ClickAwayListener onClickAway={close}>
                  <MenuList
                    id={menuId}
                    autoFocusItem={false}
                    onKeyDown={handleMenuKeyDown}
                    sx={{ py: 0.75 }}
                  >
                    <MenuItem
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      sx={{ py: 1.25 }}
                    >
                      <ListItemIcon sx={{ color: colors.black }}>
                        <LogoutIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary="Log out"
                        slotProps={{ primary: { sx: { fontWeight: 500 } } }}
                      />
                    </MenuItem>
                    <MenuItem
                      onClick={handleDeleteAccount}
                      sx={{ py: 1.25, color: colors.error }}
                    >
                      <ListItemIcon sx={{ color: colors.error }}>
                        <DeleteIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary="Delete account"
                        slotProps={{ primary: { sx: { fontWeight: 500 } } }}
                      />
                    </MenuItem>
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Box>
          </Grow>
        )}
      </Popper>
    </Box>
  );
}
