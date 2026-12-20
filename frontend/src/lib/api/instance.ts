import axios, { InternalAxiosRequestConfig, isAxiosError } from "axios";
import { toApiError } from "./errors";

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let refreshPromise: Promise<void> | null = null;

const SKIP_REFRESH = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/logout",
]; // что бы избежать бесконечный цикл выполнения запроса

export const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
  timeout: 10_000,
});

function refreshSession(): Promise<void> {
  refreshPromise ??= api
    .post("/auth/refresh")
    .then(() => undefined)
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
} // single-flight , сколько раз мы ее не вызовезем одновременно, запрос уйжет один

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (!isAxiosError(error) || !error.config) {
      return Promise.reject(toApiError(error));
    }
    const original = error.config as RetriableConfig;
    const isUnauthorize = error.response?.status === 401;
    const isSkipped = SKIP_REFRESH.some((path) =>
      original.url?.startsWith(path),
    );

    if (!isUnauthorize || isSkipped || original._retry) {
      return Promise.reject(toApiError(error));
    }

    original._retry = true;

    try {
      await refreshSession();
    } catch {
      return Promise.reject(toApiError(error));
    }

    return api(original);
  },
);
