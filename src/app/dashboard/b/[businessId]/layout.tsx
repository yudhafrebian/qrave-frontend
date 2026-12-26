import { Suspense } from "react";

import { BusinessProvider } from "@/features/business/context/business-context";
import {
  ContentSkeleton,
  DashboardLayout,
  DashboardSkeleton,
} from "@/features/dasboard";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Layout({
  children,
  params,
}: LayoutProps<"/dashboard/b/[businessId]">) {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent params={params}>{children}</DashboardContent>
    </Suspense>
  );
}

function DashboardFallback() {
  return (
    <SidebarProvider>
      <DashboardSkeleton />
      <SidebarInset>
        <ContentSkeleton />
      </SidebarInset>
    </SidebarProvider>
  );
}

async function DashboardContent({
  children,
  params,
}: LayoutProps<"/dashboard/b/[businessId]">) {
  const { businessId } = await params;

  return (
    <BusinessProvider businessId={businessId}>
      <DashboardLayout>{children}</DashboardLayout>
    </BusinessProvider>
  );
}
