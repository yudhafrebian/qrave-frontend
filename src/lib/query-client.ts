import { MutationCache, QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/server-error";

declare module "@tanstack/react-query" {
  interface Register {
    mutationMeta: {
      /** true = error ditampilkan sendiri (mis. di form), jangan munculkan toast. */
      handlesError?: boolean;
    };
  }
}

const MAX_RETRIES = 2;

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // 4xx hasilnya akan sama saja; hanya ulangi 5xx dan gangguan jaringan.
        retry: (failureCount, error) => {
          const isClientError =
            error instanceof ApiError &&
            error.status >= 400 &&
            error.status < 500;
          return !isClientError && failureCount < MAX_RETRIES;
        },
      },
    },
    mutationCache: new MutationCache({
      onError: (error, _variables, _onMutateResult, mutation) => {
        if (mutation.meta?.handlesError) return;
        toast.error(getErrorMessage(error));
      },
    }),
  });
