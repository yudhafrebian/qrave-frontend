import { api } from "@/lib/api";
import { BusinessValues, OutletValues } from "../schema";

export const createBusiness = async (payload: BusinessValues) => {
  const res = await api.post("/businesses", payload);
  return res.data.data;
};

export const createOutlet = async (
  payload: OutletValues,
  businessId: string,
) => {
  const res = await api.post(`/businesses/${businessId}/outlets`, payload);
  return res.data.data;
};
