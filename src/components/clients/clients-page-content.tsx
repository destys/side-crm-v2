"use client";

import { DataTable } from "./data-table";
import { columns } from "./columns";
import { Loader2 } from "lucide-react";
import { useClients } from "@/hooks/use-clients";
import { ClientsEmpty } from "./clients-empty";

export const ClientsPageContent = () => {
  const { data, isLoading, isError } = useClients(1, 1);
  console.log('data: ', data);

  if (isLoading)
    return (
      <div className="flex justify-center py-10 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Загрузка клиентов...
      </div>
    );

  if (isError)
    return (
      <div className="text-center text-red-500 py-10">
        Ошибка при загрузке данных
      </div>
    );

  if (!data || data.data.length === 0)
    return (
      <ClientsEmpty
        title="Нет клиентов"
        description="Добавьте первого клиента, чтобы начать работу"
      />
    );

  return <DataTable columns={columns} data={data.data} />;
};
