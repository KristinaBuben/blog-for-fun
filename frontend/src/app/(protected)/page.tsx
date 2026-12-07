import type { Metadata } from "next";
import UserGreeting from "@/components/auth/user/UserGreeting";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return <UserGreeting />;
}
