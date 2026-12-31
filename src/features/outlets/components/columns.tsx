"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "../libs/data-table-features";
import { Outlet, SheetMode } from "../types";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Edit, Eye, MoreHorizontal, MoreVertical, Power } from "lucide-react";
import SheetContainer from "./sheet-edit-outlet";
import { useState } from "react";
import SheetDetailOutlet from "./sheet-detail-outlet";
import TableAction from "./table-action";

const columnHelper = createColumnHelper<DataTableFeatures, Outlet>();

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Nama Outlet",
  }),
  columnHelper.accessor("address", {
    header: "Alamat",
  }),
  columnHelper.accessor("phone", {
    header: "Telepon",
  }),
  columnHelper.accessor("timezone", {
    header: "Zona Waktu",
  }),
  columnHelper.accessor("active", {
    header: "Status",
    cell: ({ getValue }) => {
      const active = getValue();
      return (
        <Badge variant={active ? "default" : "secondary"}>
          {active ? "Aktif" : "Nonaktif"}
        </Badge>
      );
    },
  }),
  columnHelper.display({
    id: "actions",
    header: "Aksi",
    cell: ({ row }) => <TableAction outlet={row.original} />,
  }),
]);
