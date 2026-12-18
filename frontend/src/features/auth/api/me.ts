import { ApiError } from "@/lib/api/errors";
import { api } from "@/lib/api/instance";

export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export async function getMe(): Promise<User | null> {
  try {
    const { data } = await api.get<User>("/auth/me");
    return data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}
