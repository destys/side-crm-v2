"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useClients } from "@/hooks/use-clients";
import { useModal } from "@/providers/modal-provider";
import { Database } from "@/types/supabase";
import { Textarea } from "@/components/ui/textarea";

/* ---------------- Schema ---------------- */
const formSchema = z.object({
  name: z.string().min(1, { message: "Введите имя клиента" }),
  company: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Некорректный email").optional(),
  notes: z.string().optional(),
});
type FormValues = z.infer<typeof formSchema>;

export type Client = Database["public"]["Tables"]["clients"]["Row"];

interface Props {
  client?: Client;
  mode?: "create" | "edit";
}

export const ClientModal = ({ client, mode = "create" }: Props) => {
  const { closeModal } = useModal();
  const { createClient, updateClient, isCreating, isUpdating } = useClients();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: mode === "edit" && client ? client.name : "",
      company: mode === "edit" && client ? client.company || "" : "",
      phone: mode === "edit" && client ? client.phone || "" : "",
      email: mode === "edit" && client ? client.email || "" : "",
      notes: mode === "edit" && client ? client.notes || "" : "",
    },
  });

  async function onSubmit(values: FormValues) {
    if (mode === "edit" && client) {
      await updateClient({ id: client.id, values });
    } else {
      await createClient(values);
    }
    form.reset();
    closeModal();
  }

  const isLoading = mode === "edit" ? isUpdating : isCreating;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">
        {mode === "edit" ? "Редактировать клиента" : "Добавить клиента"}
      </h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Имя клиента</FormLabel>
                <FormControl>
                  <Input placeholder="Введите имя клиента" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Компания</FormLabel>
                <FormControl>
                  <Input placeholder="Компания (необязательно)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="example@email.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Телефон</FormLabel>
                <FormControl>
                  <Input
                    type="tel"
                    placeholder="+7 (999) 999-99-99"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Заметка</FormLabel>
                <FormControl>
                  <Textarea placeholder="Комментарий" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <Spinner />
            ) : mode === "edit" ? (
              "Сохранить изменения"
            ) : (
              "Добавить клиента"
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
};
