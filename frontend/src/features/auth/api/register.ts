import { RegisterValues } from "@/lib/validation/registerSchema";
import { User } from "./me";

type RegisterResponse = {
  message: string;
  user: User;
};

type ApiError = {
  message?: string | string[];
};

export class RegisterError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "RegisterError";
  }
}

export async function registerUser(
  data: RegisterValues,
): Promise<RegisterResponse> {
  const payload = {
    name: data.username,
    email: data.email,
    password: data.password,
  };

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    },
  );

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const error = result as ApiError | null;

    const message = Array.isArray(error?.message)
      ? error.message.join(", ")
      : error?.message || "Registration failed";

    throw new RegisterError(message, response.status);
  }

  return result as RegisterResponse;
}
