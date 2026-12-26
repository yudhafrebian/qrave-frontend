import { useMutation } from "@tanstack/react-query";
import { createBusiness, createOutlet } from "./onboarding.api";
import { OutletValues } from "../schema";

export const useCreateBusinessMutation = () => {
  return useMutation({
    mutationFn: createBusiness,
    meta: { handlesError: true },
  });
};

export const useCreateOutletMutation = () => {
  return useMutation({
    mutationFn: ({
      businessId,
      payload,
    }: {
      businessId: string;
      payload: OutletValues;
    }) => createOutlet(payload, businessId),
    meta: { handlesError: true },
  });
};
