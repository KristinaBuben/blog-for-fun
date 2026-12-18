import { api } from "@/lib/api/instance";
import { RegisterValues } from "@/lib/validation/registerSchema";

type RegisterResponse = {
  message: string;
};

export async function registerUser(
  data: RegisterValues,
): Promise<RegisterResponse> {
  const { data: result } = await api.post<RegisterResponse>("/auth/register", {
    name: data.username,
    email: data.email,
    password: data.password,
  });

  return result;
}
