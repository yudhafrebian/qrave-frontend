import { useRouter } from "next/navigation";
import { useGoogleLoginMutation, useLoginMutation } from "../api/auth.query";
import { useCallback } from "react";

export const useLogin = () => {
  const router = useRouter();
  const { mutate, isPending } = useLoginMutation();

  const handleLogin = (
    values: {
      email: string;
      password: string;
    },
    onError?: (error: unknown) => void,
  ) => {
    mutate(values, {
      onSuccess: () => {
        router.push("/dashboard");
      },
      onError,
    });
  };

  return { handleLogin, isPending };
};

export const useGoogleLogin = () => {
  const router = useRouter();
  const { mutate, isPending } = useGoogleLoginMutation();

  // mutate dan router stabil, jadi fungsi ini tidak berubah antar render.
  const handleGoogleLogin = useCallback(
    (credential: string) => {
      mutate(credential, { onSuccess: () => router.push("/dashboard") });
    },
    [mutate, router],
  );

  return { handleGoogleLogin, isPending };
};