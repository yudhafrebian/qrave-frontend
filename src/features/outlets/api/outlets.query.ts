import {
  keepPreviousData,
  skipToken,
  useQuery,
} from "@tanstack/react-query";
import {
  getOutletChargeSetting,
  getOutletReceiptSetting,
  getOutlets,
  previewOutletReceipt,
} from "./outlets.api";
import { UpdateOutletReceiptSettingPayload } from "../schema";

export const useGetOutletsQuery = (businessId: string) => {
  return useQuery({
    queryKey: ["outlets", businessId],
    queryFn: () => getOutlets(businessId),
    enabled: Boolean(businessId),
  });
};

export const useGetOutletChargeSetting = (outletId: string) => {
  return useQuery({
    queryKey: ["charge-setting", outletId],
    queryFn: () => getOutletChargeSetting(outletId),
    enabled: Boolean(outletId),
  });
};

export const useGetOutletReceiptSetting = (outletId: string) => {
  return useQuery({
    queryKey: ["receipt-setting", outletId],
    queryFn: () => getOutletReceiptSetting(outletId),
    enabled: Boolean(outletId),
  });
};

export const useReceiptPreviewQuery = (
  outletId: string,
  payload: UpdateOutletReceiptSettingPayload | undefined,
) => {
  return useQuery({
    queryKey: ["receipt-preview", outletId, payload],
    queryFn: payload
      ? () => previewOutletReceipt({ outletId, payload })
      : skipToken,
    placeholderData: keepPreviousData,
  });
};
