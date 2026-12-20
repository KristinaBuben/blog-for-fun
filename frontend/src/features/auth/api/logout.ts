import { api } from "@/lib/api/instance";

type LogoutResponse = {
  message: string;
};

export async function logoutUser(): Promise<LogoutResponse> {
  const { data } = await api.post<LogoutResponse>("/auth/logout");
  return data;
}
