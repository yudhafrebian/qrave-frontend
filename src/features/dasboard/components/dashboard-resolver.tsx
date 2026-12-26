"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ErrorState } from "@/components/error-state";
import { Spinner } from "@/components/ui/spinner";
import { useGetBusinessesQuery } from "@/features/business/api/business.query";
import { useMeQuery } from "@/shared/api/shared.query";

export default function DashboardResolver() {
  const router = useRouter();

  const {
    data: user,
    isLoading: isLoadingUser,
    isError: isUserError,
  } = useMeQuery();

  const {
    data: businesses,
    isLoading: isLoadingBusinesses,
    isError: isBusinessesError,
    error: businessesError,
    refetch: refetchBusinesses,
  } = useGetBusinessesQuery();

  useEffect(() => {
    if (isLoadingUser || isLoadingBusinesses) return;

    if (isUserError || !user) {
      router.replace("/login");
      return;
    }

    if (user.role === "SUPER_ADMIN") {
      router.replace("/admin");
      return;
    }

    if (isBusinessesError || !businesses) return;

    if (businesses.length === 0) {
      router.replace("/onboarding");
      return;
    }

    // Jangan memilih bisnis secara otomatis jika ada lebih dari satu.
    if (businesses.length > 1) {
      router.replace("/select-business");
      return;
    }

    const business = businesses[0];

    if (business.suspended) {
      router.replace(`/business-suspended/${business.id}`);
      return;
    }

    // OWNER / ADMIN
    if (business.role === "OWNER" || business.role === "ADMIN") {
      router.replace(`/dashboard/b/${business.id}`);
      return;
    }

    // Outlet member
    if (business.outlets.length === 1) {
      const outlet = business.outlets[0];

      switch (outlet.role) {
        case "MANAGER":
          router.replace(`/outlets/${outlet.id}/manage`);
          return;

        case "CASHIER":
          router.replace(`/pos/${outlet.id}`);
          return;

        case "KITCHEN_STAFF":
          router.replace(`/kds/${outlet.id}`);
          return;
      }
    }

    // Jika punya beberapa outlet, perlu memilih outlet.
    router.replace(`/select-outlet?businessId=${business.id}`);
  }, [
    user,
    businesses,
    isLoadingUser,
    isLoadingBusinesses,
    isUserError,
    isBusinessesError,
    router,
  ]);

  // Daftar bisnis gagal dimuat: tampilkan error + tombol coba lagi agar
  // pengguna tidak tertahan di layar "Menyiapkan dashboard...".
  if (isBusinessesError && !isLoadingUser && user) {
    return (
      <ErrorState
        className="min-h-screen"
        error={businessesError}
        onRetry={() => void refetchBusinesses()}
      />
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner />
        Menyiapkan dashboard...
      </p>
    </div>
  );
}
