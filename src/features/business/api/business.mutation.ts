import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBusiness } from "./business.api";
import { toast } from "sonner";

export const useUpdateBusinessMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateBusiness,
    meta: { handlesError: true },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["business"] });
      toast.success("Informasi Bisnis berhasil diubah!");
    },
  });
};
