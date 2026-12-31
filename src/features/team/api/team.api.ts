import { api } from "@/lib/api";

export const getTeams = async (businessId: string) => {
  const res = await api.get(`/businesses/${businessId}/members`);
  return res.data.data;
};
