"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase/client";
import { toast } from "sonner";
import type { Tables, TablesInsert } from "@/types/supabase";

// Строки таблицы clients
type Client = Tables<"clients">;
// Тип для вставки новых клиентов
type NewClient = TablesInsert<"clients">;

export function useClients() {
  const queryClient = useQueryClient();

  /* ---------------- FETCH ---------------- */
  const clientsQuery = useQuery({
    queryKey: ["clients"],
    queryFn: async (): Promise<Client[]> => {
      const { data, error } = await supabase
        .from("clients")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data ?? [];
    },
  });

  /* ---------------- CREATE ---------------- */
  const createClient = useMutation({
    mutationFn: async (values: {
      name: string;
      company?: string;
      phone?: string;
      email?: string;
      notes?: string;
    }) => {
      // 👇 используем строго типизированный Insert
      const payload: NewClient = {
        name: values.name.trim(),
        email: values.email?.trim() || null,
        phone: values.phone?.trim() || null,
        company: values.company?.trim() || null,
        notes: values.notes?.trim() || null,
      };

      const { error } = await supabase.from("clients").insert(payload);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Клиент успешно добавлен");
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Ошибка при добавлении клиента", {
        description:
          error instanceof Error ? error.message : "Попробуйте позже.",
      });
    },
  });
  const deleteClient = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("clients").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Клиент удалён");
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Ошибка при удалении клиента", {
        description:
          error instanceof Error ? error.message : "Попробуйте позже.",
      });
    },
  });
  const deleteClients = useMutation({
    mutationFn: async (ids: string[]) => {
      const { error } = await supabase.from("clients").delete().in("id", ids);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Выбранные клиенты удалены");
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Ошибка при удалении клиентов", {
        description:
          error instanceof Error ? error.message : "Попробуйте позже.",
      });
    },
  });

  return {
    ...clientsQuery,
    createClient: createClient.mutateAsync,
    deleteClient: deleteClient.mutateAsync,
    deleteClients: deleteClients.mutateAsync,
    isCreating: createClient.isPending,
    isDeleting: deleteClient.isPending,
    isDeletingMany: deleteClients.isPending,
  };
}
