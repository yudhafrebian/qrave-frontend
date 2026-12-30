export {
  useGetOutletsQuery,
  useGetOutletChargeSetting,
  useGetOutletReceiptSetting,
  useReceiptPreviewQuery,
} from "./api/outlets.query";
export type { Outlet, OutletReceiptSetting } from "./types";
export { updateOutletChargeSettingSchema } from "./schema";
export {
  type ChargeInput,
  type UpdateOutletChargeSettingPayload,
} from "./schema";
export {
  useUpdateOutletChargeSettingMutation,
  useUpdateOutletMutation,
  useUpdateOutletReceiptSettingMutation,
} from "./api/outlets.mutation";

export { default as OutletsPage } from "./components/page";
