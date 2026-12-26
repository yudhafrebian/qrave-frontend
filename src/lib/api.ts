import axios, { type InternalAxiosRequestConfig } from "axios";

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    public fields?: Record<string, string[]>,
  ) {
    super(code);
    this.name = "ApiError";
  }
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: { "X-Requested-With": "XMLHttpRequest" },
});

// 401 dari endpoint ini bukan berarti access token kedaluwarsa.
const NO_REFRESH = ["/auth/login", "/auth/google", "/auth/refresh", "/auth/logout"];

// Satu promise bersama: refresh paralel bisa dianggap pencurian token oleh backend.
let refreshing: Promise<unknown> | null = null;

const toApiError = (error: unknown) => {
  if (!axios.isAxiosError(error)) return error;
  if (!error.response) return new ApiError(0, "network_error");
  const body = error.response.data?.error;
  return new ApiError(
    error.response.status,
    body?.code ?? "internal_error",
    body?.fields,
  );
};

api.interceptors.response.use(undefined, async (error) => {
  const original = error.config as
    | (InternalAxiosRequestConfig & { _retried?: boolean })
    | undefined;

  if (
    error.response?.status !== 401 ||
    !original ||
    original._retried ||
    NO_REFRESH.includes(original.url ?? "")
  ) {
    throw toApiError(error);
  }

  original._retried = true;
  refreshing ??= api
    .post("/auth/refresh")
    .catch(() => null)
    .finally(() => {
      refreshing = null;
    });
  await refreshing;
  
  try {
    return await api(original);
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) redirectToLogin();
    throw e;
  }
});

// Halaman yang boleh dibuka tanpa sesi: jangan dilempar ke /login dari sini.
const PUBLIC_PREFIXES = [
  "/login",
  "/register",
  "/verify-email",
  "/forgot-password",
  "/reset-password",
  "/set-password",
  "/t/",
];

const redirectToLogin = () => {
  if (typeof window === "undefined") return;
  const { pathname } = window.location;
  if (PUBLIC_PREFIXES.some((p) => pathname.startsWith(p))) return;
  // Reload penuh sekalian membersihkan cache TanStack Query dan state lain.
  window.location.replace("/login");
};