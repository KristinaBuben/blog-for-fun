import { isAxiosError } from "axios";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type NestErrorBody = {
  message?: string | string[];
};

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (isAxiosError<NestErrorBody>(error)) {
    if (!error.response) {
      return new ApiError("Server is unavailable. Try again later.", 0);
    }

    const raw = error.response.data?.message;
    const message = Array.isArray(raw)
      ? raw.join(", ")
      : raw || "Request failed";

    return new ApiError(message, error.response.status);
  }

  return new ApiError("Something went wrong. Try again.", 0);
}
