import type { Metadata } from "next";
import Box from "@mui/material/Box";
import AddPostButton from "@/components/posts/AddPostButton";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        alignItems: "top",
      }}
    >
      <AddPostButton />
    </Box>
  );
}
