import { api } from "@/lib/api";
import { Outlet } from "../types";

export const getOutlets = async (businessId: string): Promise<Outlet[]> => {
  const res = await api.get<{ data: Outlet[] }>(
    `/businesses/${businessId}/outlets`,
  );
  return res.data.data;
};
