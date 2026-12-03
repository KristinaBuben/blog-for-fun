import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center bg-white px-5 py-10 sm:px-6">
      {children}
    </main>
  );
}
