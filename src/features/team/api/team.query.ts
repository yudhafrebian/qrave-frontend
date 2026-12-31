import { useQuery } from "@tanstack/react-query";
import { getTeams } from "./team.api";

export const useGetTeamsQuery = (businessId: string) => {
  return useQuery({
    queryFn: () => getTeams(businessId),
    queryKey: ["business-member", businessId],
  });
};
