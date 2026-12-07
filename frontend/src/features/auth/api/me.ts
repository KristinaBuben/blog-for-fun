export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};
export async function getMe(): Promise<User | null> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  if (res.status === 401) return null;
  if (!res.ok) throw new Error("Failed to load current user");

  return res.json();
}
