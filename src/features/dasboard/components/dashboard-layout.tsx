"use client";

import { useBusiness } from "@/features/business/context/business-context";
import { useGetBusinessesQuery } from "@/features/business/api/business.query";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ErrorState } from "@/components/error-state";
import AppSidebar from "./app-sidebar";
import SidebarSkeleton from "./sidebar-skeleton";
import type { DashboardRole } from "./nav-content";

function DashboardLayout({
  children,
  outletId,
}: {
  children: React.ReactNode;
  outletId?: string;
}) {
  const { businessId, business, isLoading, isError, error, refetch } =
    useBusiness();
  const { data: businesses, isLoading: isLoadingBusinesses } =
    useGetBusinessesQuery();

  const summary = businesses?.find((item) => item.id === businessId);

  // outletId tidak ada di URL dashboard bisnis, jadi untuk staf outlet diambil
  // dari daftar bisnis (GET /businesses) miliknya.
  const activeOutlet = outletId
    ? summary?.outlets.find((outlet) => outlet.id === outletId)
    : summary?.outlets.length === 1
      ? summary.outlets[0]
      : undefined;

  // Staf outlet murni tidak punya akses ke detail bisnis (404), jadi role
  // diambil dari keanggotaan outlet pada daftar bisnis.
  const outletRole = summary?.role == null ? activeOutlet?.role : undefined;
  const role: DashboardRole | undefined =
    business?.myRole ?? summary?.role ?? outletRole ?? undefined;
  const title = business?.name ?? summary?.name;

  const isOutletStaff = !business && Boolean(outletRole);
  const showError =
    isError && !isOutletStaff && !isLoadingBusinesses && !business;

  return (
    <SidebarProvider>
      {(isLoading || isLoadingBusinesses) && <SidebarSkeleton />}
      {role && (
        <AppSidebar
          businessId={businessId}
          role={role}
          outletId={activeOutlet?.id}
          title={title}
        />
      )}
      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/70">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-1 data-[orientation=vertical]:h-4"
          />
          <span className="truncate text-sm font-medium text-muted-foreground">
            {title ?? "Dashboard"}
          </span>
        </header>
        <div className="flex-1 p-6">
          {showError ? (
            <ErrorState error={error} onRetry={refetch} />
          ) : (
            children
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default DashboardLayout;
