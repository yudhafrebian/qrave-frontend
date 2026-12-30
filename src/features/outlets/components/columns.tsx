"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "../libs/data-table-features";
import { Outlet } from "../types";
import { Badge } from "@/components/ui/badge";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

// Use `accessor` for data columns and `display` for columns without one.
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
//   columnHelper.display({
//     id: "actions",
//     cell:
//   })
]);
