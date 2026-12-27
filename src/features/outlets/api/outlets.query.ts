import { useQueries, useQuery } from "@tanstack/react-query";
import { getOutlets } from "./outlets.api";

export const useGetOutletsQuery = (businessId: string) => {
  return useQuery({
    queryKey: ["outlets", businessId],
    queryFn: () => getOutlets(businessId),
    enabled: Boolean(businessId)
  });
};
