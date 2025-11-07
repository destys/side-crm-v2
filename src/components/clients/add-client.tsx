"use client";
import { useModal } from "@/providers/modal-provider";
import { Button } from "../ui/button";
import { PlusCircleIcon } from "lucide-react";

export const AddClient = () => {
  const { openModal } = useModal();
  return (
    <Button onClick={() => openModal("CreateClient")}>
      <PlusCircleIcon />
      Добавить клиента
    </Button>
  );
};
