import { api } from "@/lib/api";
import {
  Outlet,
  OutletChargeSetting,
  OutletReceiptSetting,
  ReceiptPreview,
} from "../types";
import {
  OutletValues,
  UpdateOutletChargeSettingPayload,
  UpdateOutletPayload,
  UpdateOutletReceiptSettingPayload,
} from "../schema";

export const getOutlets = async (businessId: string): Promise<Outlet[]> => {
  const res = await api.get<{ data: Outlet[] }>(
    `/businesses/${businessId}/outlets`,
  );
  return res.data.data;
};

export const getOutletChargeSetting = async (
  outletId: string,
): Promise<OutletChargeSetting> => {
  const res = await api.get<{ data: OutletChargeSetting }>(
    `/outlets/${outletId}/charge-setting`,
  );
  return res.data.data;
};

export const getOutletReceiptSetting = async (
  outletId: string,
): Promise<OutletReceiptSetting> => {
  const res = await api.get<{ data: OutletReceiptSetting }>(
    `/outlets/${outletId}/receipt-setting`,
  );
  return res.data.data;
};

export const updateOutlet = async (data: {
  outletId: string;
  payload: UpdateOutletPayload;
}): Promise<Outlet> => {
  const res = await api.patch<{ data: Outlet }>(
    `/outlets/${data.outletId}`,
    data.payload,
  );
  return res.data.data;
};

export const updateOutletChargeSetting = async (data: {
  outletId: string;
  payload: UpdateOutletChargeSettingPayload;
}) => {
  await api.put(`/outlets/${data.outletId}/charge-setting`, data.payload);
};

export const updateOutletReceiptSetting = async (data: {
  outletId: string;
  payload: UpdateOutletReceiptSettingPayload;
}): Promise<UpdateOutletReceiptSettingPayload> => {
  const res = await api.put<{ data: OutletReceiptSetting }>(
    `/outlets/${data.outletId}/receipt-setting`,
    data.payload,
  );
  return res.data.data;
};

export const previewOutletReceipt = async (data: {
  outletId: string;
  payload: UpdateOutletReceiptSettingPayload;
}): Promise<ReceiptPreview> => {
  const res = await api.post<{ data: ReceiptPreview }>(
    `/outlets/${data.outletId}/receipt-setting/preview`,
    data.payload,
  );
  return res.data.data;
};

export const updateOutletStatus = async (data: {
  businessId: string;
  outletId: string;
  payload: {
    active: boolean;
  };
}): Promise<Outlet> => {
  const res = await api.patch<{ data: Outlet }>(
    `/businesses/${data.businessId}/outlets/${data.outletId}/status`,
    data.payload,
  );
  return res.data.data;
};

export const createOutlet = async (
  payload: OutletValues,
  businessId: string,
): Promise<Outlet> => {
  const res = await api.post<{data: Outlet}>(`/businesses/${businessId}/outlets`, payload);
  return res.data.data;
};
