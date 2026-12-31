import {
  QueryClient,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createOutlet,
  updateOutlet,
  updateOutletChargeSetting,
  updateOutletReceiptSetting,
  updateOutletStatus,
} from "./outlets.api";
import { OutletValues } from "../schema";
import { getErrorMessage } from "@/lib/server-error";

export const useUpdateOutletMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateOutlet,
    meta: { handlesError: true },
    onSuccess: (data) => {
      toast.success("Informasi outlet berhasil diubah!");
      // "businesses" juga memuat nama & kode outlet
      return Promise.all([
        qc.invalidateQueries({ queryKey: ["outlets", data.businessId] }),
        qc.invalidateQueries({ queryKey: ["businesses"] }),
      ]);
    },
  });
};

export const useUpdateOutletChargeSettingMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateOutletChargeSetting,
    meta: { handlesError: true },
    onSuccess: (_data, { outletId }) => {
      toast.success("Pajak & service charge berhasil disimpan!");
      // return = tunggu data terbaru sebelum form dikunci lagi
      return qc.invalidateQueries({ queryKey: ["charge-setting", outletId] });
    },
  });
};

export const useUpdateOutletReceiptSettingMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateOutletReceiptSetting,
    meta: { handlesError: true },
    onSuccess: (setting, { outletId }) => {
      qc.setQueryData(["receipt-setting", outletId], setting);
      toast.success("Pengaturan struk berhasil disimpan!");
    },
  });
};

export const useUpdateOutletStatusMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateOutletStatus,
    meta: { handlesError: true },
    onSuccess: (data) => {
      toast.success(
        data.active
          ? "Outlet berhasil diaktifkan"
          : "Outlet Berhasil dinonaktifkan",
      );

      return Promise.all([
        qc.invalidateQueries({ queryKey: ["outlets", data.businessId] }),
        qc.invalidateQueries({ queryKey: ["businesses"] }),
      ]);
    },
    onError(error) {
      toast.error("Ganti status outlet gagal", {
        description: getErrorMessage(error),
      });
    },
  });
};

export const useCreateOutletMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({
      businessId,
      payload,
    }: {
      businessId: string;
      payload: OutletValues;
    }) => createOutlet(payload, businessId),
    meta: { handlesError: true },
    onSuccess: (data) => {
      toast.success(`Outlet ${data.name} berhasil dibuat!`);

      return Promise.all([
        qc.invalidateQueries({ queryKey: ["outlets", data.businessId] }),
        qc.invalidateQueries({ queryKey: ["businesses"] }),
      ]);
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};
