import { LoginValues } from "@/lib/validation/loginSchema";

type LoginResponse = {
  message: string;
};

type ApiError = {
  message?: string | string[];
};

export class LoginError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "LoginError";
  }
}

export async function loginUser(data: LoginValues): Promise<LoginResponse> {
  const payload = {
    email: data.email,
    password: data.password,
  };

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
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
      : error?.message || "Login failed";

    throw new LoginError(message, response.status);
  }

  return result as LoginResponse;
}
