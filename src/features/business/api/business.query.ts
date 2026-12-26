import { useQuery } from "@tanstack/react-query";
import { getBusinessById, getBusinesses } from "./business.api";

export const useGetBusinessesQuery = () => {
  return useQuery({
    queryKey: ["businesses"],
    queryFn: getBusinesses,
  });
};

export const useGetBusinessByIdQuery = (businessId: string) => {
  return useQuery({
    queryKey: ["business", businessId],
    queryFn: () => getBusinessById(businessId),
    enabled: Boolean(businessId),
  });
};
