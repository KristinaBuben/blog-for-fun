import { api } from "@/lib/api/instance";
import { LoginValues } from "@/lib/validation/loginSchema";

type LoginResponse = {
  message: string;
};

export async function loginUser(data: LoginValues): Promise<LoginResponse> {
  const { data: result } = await api.post<LoginResponse>("/auth/login", {
    email: data.email,
    password: data.password,
  });

  return result;
}
