import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  forgotPasswordRequest,
  login,
  loginWithGoogle,
  logout,
  register,
  resendVerification,
  resetPassword,
  verifyEmail,
} from "./auth.api";
import { toast } from "sonner";

export const useLoginMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: login,
    meta: { handlesError: true },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user"] });
      toast.success("Berhasil login");
    },
  });
};

export const useGoogleLoginMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: loginWithGoogle,
    onSuccess: (user) => {
      qc.invalidateQueries({ queryKey: ["user"] });
      toast.success(
        user.deletionCancelled
          ? "Penghapusan akun dibatalkan. Selamat datang kembali!"
          : "Berhasil login",
      );
    },
  });
};

export const useLogoutMutation = () => {
  const qc = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: logout,
    meta: { handlesError: true },
    onSuccess: () => {
      qc.clear();
      toast.success("Berhasil keluar");
      router.replace("/login");
    },
  });
};

export const useForgotPasswordRequestMutation = () => {
  return useMutation({
    mutationFn: forgotPasswordRequest,
  });
};

export const useResetPasswordMutation = () => {
  return useMutation({
    mutationFn: resetPassword,
    meta: { handlesError: true },
  });
};

export const useRegisterMutation = () => {
  return useMutation({
    mutationFn: register,
    meta: { handlesError: true },
  });
};

export const useVerifyEmailMutation = () => {
  return useMutation({
    mutationFn: verifyEmail,
    meta: { handlesError: true },
  });
};

export const useResendVerificationMutation = () => {
  return useMutation({
    mutationFn: resendVerification,
    meta: { handlesError: true },
  });
};
