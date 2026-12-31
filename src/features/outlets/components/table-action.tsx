"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreVertical, Power } from "lucide-react";
import SheetDetailOutlet from "./sheet-detail-outlet";
import { Outlet, SheetMode } from "../types";
import { useState } from "react";
import SheetEditOutlet from "./sheet-edit-outlet";
import ConfirmationDialog from "@/shared/components/confirmation-dialog";
import { useBusiness } from "@/features/business";
import { useUpdateOutletStatusMutation } from "../api/outlets.mutation";
import { cn } from "cn";
import SheetCreateOutlet from "./sheet-create-outlet";

interface TableActionProps {
  outlet: Outlet;
}

const TableAction: React.FC<TableActionProps> = (props) => {
  const [mode, setMode] = useState<SheetMode>(null);
  const [openDialog, setOpenDialog] = useState<boolean>(false);

  const { businessId } = useBusiness();
  const { mutate, isPending } = useUpdateOutletStatusMutation();

  const handleUpdateStatus = () => {
    mutate(
      {
        businessId,
        outletId: props.outlet.id,
        payload: {
          active: !props.outlet.active,
        },
      },
      {
        onSuccess: () => setOpenDialog(false),
      },
    );
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant={"ghost"} size={"icon"}>
            <MoreVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {props.outlet.active && (
            <DropdownMenuItem onClick={() => setMode("detail")}>
              <Eye /> Lihat Detail
            </DropdownMenuItem>
          )}
          {props.outlet.active && (
            <DropdownMenuItem onClick={() => setMode("edit")}>
              <Edit /> Edit
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            className={cn(!props.outlet.active && "text-green-600")}
            variant={props.outlet.active ? "destructive" : "default"}
            onClick={() => setOpenDialog(true)}
          >
            <Power /> {props.outlet.active ? "Nonaktifkan" : "Aktifkan"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <SheetDetailOutlet
        open={mode === "detail"}
        outlet={props.outlet}
        onOpenChange={(open) => {
          if (!open) setMode(null);
        }}
      />

      <SheetEditOutlet
        open={mode === "edit"}
        outlet={props.outlet}
        onOpenChange={(open) => {
          if (!open) setMode(null);
        }}
      />

      <ConfirmationDialog
        open={openDialog}
        setOpen={setOpenDialog}
        title={`${props.outlet.active ? "Nonaktifkan" : "Aktifkan"} ${props.outlet.name}?`}
        description={
          props.outlet.active
            ? "Outlet ini tidak bisa dibuka lagi oleh staf, termasuk kasir dan dapur, sampai diaktifkan kembali. Datanya tidak dihapus."
            : "Outlet akan diaktifkan kembali, semua fitur akan kembali normal."
        }
        confirmButton={props.outlet.active ? "Nonaktifkan" : "Aktifkan"}
        isPending={isPending}
        onCancel={() => setOpenDialog(false)}
        onConfirm={handleUpdateStatus}
        confirmButtonVariant={props.outlet.active ? "destructive" : "default"}
      />
    </>
  );
};

export default TableAction;
