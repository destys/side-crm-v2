"use client";

import { format } from "date-fns";

import { Database } from "@/types/supabase";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { ProjectRowActions } from "./project-row-actions";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

export const columns: ColumnDef<
  Database["public"]["Tables"]["clients"]["Row"]
>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
            ? "indeterminate"
            : false
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-0.5"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-0.5"
      />
    ),
    enableSorting: false,
    enableHiding: false,
    meta: {
      align: "center-left",
    },
  },
  {
    accessorKey: "created_at",
    header: "Создано",
    cell: ({ row }) =>
      row.original.created_at &&
      format(row.original.created_at, "dd.MM.yyyy HH:mm"),
  },
  {
    id: "name",
    header: "Имя",
    cell: ({ row }) => (
      <div>
        <div>{row.original.name}</div>
        <div className="text-xs">{row.original.company}</div>
      </div>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Телефон",
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <div className="flex justify-end">
        <ProjectRowActions client={row.original} />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
];
