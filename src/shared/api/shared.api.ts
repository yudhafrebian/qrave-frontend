import { api } from "@/lib/api";
import { Me } from "../types/types";

export const me = async () => {
  const res = await api.get<{ data: Me }>("/auth/me");
  return res.data.data;
};
