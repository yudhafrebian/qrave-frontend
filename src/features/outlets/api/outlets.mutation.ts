import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  updateOutlet,
  updateOutletChargeSetting,
  updateOutletReceiptSetting,
} from "./outlets.api";

export const useUpdateOutletMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateOutlet,
    meta: { handlesError: true },
    onSuccess: () => {
      toast.success("Informasi outlet berhasil diubah!");
      // "businesses" juga memuat nama & kode outlet
      return Promise.all([
        qc.invalidateQueries({ queryKey: ["outlets"] }),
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
