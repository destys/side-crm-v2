import { Database } from "@/types/supabase";
import { Button } from "@/components/ui/button";
import { Edit2Icon, Trash2Icon } from "lucide-react";

import { useModal } from "@/providers/modal-provider";
import { useClients } from "@/hooks/use-clients";
import { useConfirm } from "@/providers/confirm-provider";

export type Client = Database["public"]["Tables"]["clients"]["Row"];

interface Props {
  client: Client;
}

export const ClientRowActions = ({ client }: Props) => {
  const { openModal } = useModal();
  const confirm = useConfirm();
  const { deleteClient } = useClients();

  const handleDelete = async (id: string) => {
    await confirm({
      title: "Удалить клиента?",
      description: "Это действие нельзя отменить.",
      confirmText: "Удалить",
      variant: "destructive",
    });

    await deleteClient(id);
  };

  return (
    <div className="flex gap-2">
      <Button
        variant={"secondary"}
        onClick={() =>
          openModal("ClientModal", {
            client,
            mode: "edit",
          })
        }
      >
        <Edit2Icon />
      </Button>
      <Button variant={"destructive"} onClick={() => handleDelete(client.id)}>
        <Trash2Icon />
      </Button>
    </div>
  );
};
