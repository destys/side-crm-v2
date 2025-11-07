"use client";

import { Spinner } from "@/components/ui/spinner";
import { useClients } from "@/hooks/use-clients";
import { ProjectsEmpty } from "./projects-empty";
import { DataTable } from "./data-table";
import { columns } from "./columns";

export const ProjectsPageContent = () => {
  const { data, isLoading, isError } = useClients();

  if (isLoading)
    return (
      <div className="flex justify-center py-10 text-muted-foreground">
        <Spinner className="mr-2 h-5 w-5 animate-spin" />
        Загрузка клиентов...
      </div>
    );

  if (isError)
    return (
      <div className="text-center text-red-500 py-10">
        Ошибка при загрузке данных
      </div>
    );

  if (!data || data.length === 0)
    return (
      <ProjectsEmpty
        title="Нет клиентов"
        description="Добавьте первого клиента, чтобы начать работу"
      />
    );

  return <DataTable columns={columns} data={data} />;
};
