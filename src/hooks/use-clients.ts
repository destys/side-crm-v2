"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase/client";
import { toast } from "sonner";
import type { Tables, TablesInsert } from "@/types/supabase";

// Строки таблицы clients
type Client = Tables<"clients">;
// Тип для вставки новых клиентов
type NewClient = TablesInsert<"clients">;

export function useClients(page: number = 1, limit: number = 20) {
  const queryClient = useQueryClient();

  /* ---------------- FETCH ---------------- */
  const clientsQuery = useQuery({
    queryKey: ["clients", page, limit],
    queryFn: async (): Promise<{ data: Client[]; total: number; pageCount: number }> => {
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      const { data, error, count } = await supabase
        .from("clients")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .range(from, to);

      if (error) throw error;
      const total = count ?? 0;
      const pageCount = Math.ceil(total / limit);
      return { data: data ?? [], total, pageCount };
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
  /* ---------------- UPDATE ---------------- */
  const updateClient = useMutation({
    mutationFn: async (values: {
      id: string;
      values: Partial<Pick<Client, "name" | "email" | "phone" | "company" | "notes">>;
    }) => {
      const { error } = await supabase
        .from("clients")
        .update({
          ...(values.values.name !== undefined ? { name: values.values.name.trim() } : {}),
          ...(values.values.email !== undefined ? { email: values.values.email?.trim() || null } : {}),
          ...(values.values.phone !== undefined ? { phone: values.values.phone?.trim() || null } : {}),
          ...(values.values.company !== undefined ? { company: values.values.company?.trim() || null } : {}),
          ...(values.values.notes !== undefined ? { notes: values.values.notes?.trim() || null } : {}),
        })
        .eq("id", values.id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Клиент обновлён");
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Ошибка при обновлении клиента", {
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
    updateClient: updateClient.mutateAsync,
    deleteClient: deleteClient.mutateAsync,
    deleteClients: deleteClients.mutateAsync,
    isCreating: createClient.isPending,
    isUpdating: updateClient.isPending,
    isDeleting: deleteClient.isPending,
    isDeletingMany: deleteClients.isPending,
  };
}
