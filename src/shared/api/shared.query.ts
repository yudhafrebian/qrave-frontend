import { useQuery } from "@tanstack/react-query";
import { me } from "./shared.api";

export const useMeQuery = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: me,
    retry: false,
  });
};
