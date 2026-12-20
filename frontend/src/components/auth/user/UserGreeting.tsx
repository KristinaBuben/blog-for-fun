"use client";

import { useCurrentUser } from "@/features/auth/queries/useMe";

export default function UserGreeting() {
  const { user } = useCurrentUser();

  if (!user) return null;

  return (
    <div>
      <p>Привет, {user.name}!</p>
      <p>Email: {user.email}</p>
      <p>ID: {user.id}</p>
      <p>Зарегистрирован: {new Date(user.createdAt).toLocaleDateString()}</p>
    </div>
  );
}
