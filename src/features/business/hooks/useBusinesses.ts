import { useUpdateBusinessMutation } from "../api/business.mutation";
import { UpdateBusinessPayload } from "../schema";

interface Opt<T = unknown> {
  onSuccess?: (data: T) => void;
  onError?: (e: unknown) => void;
}

export const useUpdateBusiness = () => {
  const { mutate, isPending } = useUpdateBusinessMutation();

  const handleUpdate = (
    data: {
      businessId: string;
      payload: UpdateBusinessPayload;
    },
    opt?: Opt,
  ) => mutate(data, opt);

  return { handleUpdate, isPending };
};
