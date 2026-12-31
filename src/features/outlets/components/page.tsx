"use client";
import { Button } from "@/components/ui/button";
import { useBusiness } from "@/features/business";
import { Plus, Store } from "lucide-react";
import { useGetOutletsQuery } from "../api/outlets.query";
import OutletCount from "./outlet-count";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import GenericTooltip from "@/shared/components/generic-tooltip";
import SheetCreateOutlet from "./sheet-create-outlet";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { ErrorState } from "@/components/error-state";

const OutletsPage = () => {
  const [openSheet, setOpenSheet] = useState<boolean>(false);
  const { businessId, business } = useBusiness();

  const {
    data: outlets,
    isPending,
    isError,
    error,
    refetch,
  } = useGetOutletsQuery(businessId);

  const isReady = !!business && !!outlets;
  const maxOutlets = business?.entitlement.limits.maxOutlets ?? null;
  const activeCount = outlets?.filter((outlet) => outlet.active).length ?? 0;
  const isQuotaFull = maxOutlets !== null && activeCount >= maxOutlets;

  if (isPending) {
    return (
      <div className="flex justify-center items-center h-full">
        <Spinner />
      </div>
    );
  }

  if (isError && !outlets) {
    return <ErrorState error={error} onRetry={() => void refetch()} />;
  }

  return (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold">Outlet</h1>
            <p className="text-muted-foreground text-sm">
              Kelola seluruh cabang bisnismu.
            </p>
          </div>
          <Button
            onClick={() => setOpenSheet(true)}
            disabled={!isReady || isQuotaFull}
          >
            <Plus />
            Tambah Outlet
          </Button>
        </div>

        <OutletCount
          activeCount={activeCount}
          isQuotaFull={isQuotaFull}
          maxOutlets={maxOutlets}
        />

        <div>
          <DataTable columns={columns} data={outlets || []} />
        </div>
      </div>

      <SheetCreateOutlet
        open={openSheet}
        onOpenChange={(open) => {
          if (!open) setOpenSheet(false);
        }}
      />
    </>
  );
};

export default OutletsPage;
