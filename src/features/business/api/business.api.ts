import { api } from "@/lib/api";
import { BusinessDetail, BusinessSummary } from "../types";
import { UpdateBusinessPayload } from "../schema";

export const getBusinesses = async (): Promise<BusinessSummary[]> => {
  const res = await api.get<{ data: BusinessSummary[] }>("/businesses");
  return res.data.data;
};

export const getBusinessById = async (
  businessId: string,
): Promise<BusinessDetail> => {
  const res = await api.get<{ data: BusinessDetail }>(
    `/businesses/${businessId}`,
  );
  return res.data.data;
};

export const updateBusiness = async (data: {
  businessId: string;
  payload: UpdateBusinessPayload;
}) => {
  await api.patch(`/businesses/${data.businessId}`, data.payload);
};
