"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";
import { useLogoutMutation } from "@/features/auth/api/auth.query";
import { useMeQuery } from "@/shared/api/shared.query";
import { LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { DashboardRole } from "./nav-content";

const ROLE_LABELS: Record<DashboardRole, string> = {
  OWNER: "Pemilik",
  ADMIN: "Admin",
  MANAGER: "Manajer",
  CASHIER: "Kasir",
  KITCHEN_STAFF: "Staf Dapur",
};

interface DashboardFooterProps {
  businessId: string;
  role: DashboardRole;
}

const DashboardFooter: React.FC<DashboardFooterProps> = ({
  businessId,
  role,
}) => {
  const [open, setOpen] = useState<boolean>(false);

  const { data: me } = useMeQuery();
  const { mutate, isPending } = useLogoutMutation();

  const initials = me?.name
    ?.split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size={"lg"}>
                  <Avatar>
                    <AvatarImage src={me?.avatarUrl ?? undefined} alt={me?.name} />
                    <AvatarFallback>
                      {initials || <User />}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid min-w-0 text-left text-sm leading-tight">
                    <p className="truncate font-medium">{me?.name ?? "Memuat..."}</p>
                    <p className="truncate text-muted-foreground">
                      {ROLE_LABELS[role]}
                    </p>
                  </div>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild>
                    <Link href="/akun">
                      <User /> Profil
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard/b/${businessId}/settings`}>
                      <Settings /> Pengaturan
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onSelect={(e) => {
                      e.preventDefault();
                      setOpen(true);
                    }}
                    variant="destructive"
                  >
                    <LogOut /> Keluar
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Keluar dari akun?</AlertDialogTitle>
            <AlertDialogDescription>
              Anda akan keluar dari sesi ini dan perlu masuk kembali untuk
              mengakses dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant={"outline"}>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                mutate(undefined, {
                  onSuccess: () => setOpen(false),
                  onError: () => setOpen(false),
                })
              }
              variant={"destructive"}
              disabled={isPending}
              className="transition ease-in-out duration-200"
            >
              {isPending ? <Spinner /> : "Keluar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DashboardFooter;
