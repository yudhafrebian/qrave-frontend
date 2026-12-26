import { api } from "@/lib/api";
import type { LoginValues, RegisterValues } from "../schemas";
import { LoginUser } from "@/shared/types/types";

export const login = async (values: LoginValues) => {
  const res = await api.post<{ data: LoginUser }>("/auth/login", values);
  return res.data.data;
};

export const loginWithGoogle = async (credential: string) => {
  const res = await api.post<{ data: LoginUser }>("/auth/google", {
    credential,
  });
  return res.data.data;
};

export const logout = async () => {
  await api.post("/auth/logout");
};

export const forgotPasswordRequest = async (email: string) => {
  const res = await api.post("/auth/forgot-password", { email });
  return res.data;
};

export const resetPassword = async (data: {
  token: string;
  newPassword: string;
}) => {
  const res = await api.post("/auth/reset-password", data);
  return res.data;
};

export const register = async (data: RegisterValues) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

export const verifyEmail = async (token: string) => {
  const res = await api.post("/auth/verify-email", {token});
  return res.data;
};

export const resendVerification = async (email: string) => {
  const res = await api.post("/auth/resend-verification", { email });
  return res.data;
};
