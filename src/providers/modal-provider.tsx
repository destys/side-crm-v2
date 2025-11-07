/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { createContext, useContext, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { CreateClientModal } from "@/components/modals/create-client-modal";
import { EditClientModal } from "@/components/modals/edit-client-modal";

type ModalComponentProps = Record<string, any>;

interface ModalContextType {
  openModal: (name: string, props?: ModalComponentProps) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | null>(null);

export const useModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used inside ModalProvider");
  return ctx;
};

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [modals] = useState<Record<string, React.ComponentType<any>>>(() => ({
    CreateClient: CreateClientModal,
    EditClient: EditClientModal,
  }));

  const [active, setActive] = useState<{
    name: string;
    Component: React.ComponentType<any>;
    props?: Record<string, any>;
  } | null>(null);

  const openModal = (name: string, props?: Record<string, any>) => {
    const Component = modals[name];
    if (!Component) {
      console.warn(`Modal '${name}' not registered`);
      return;
    }
    setActive({ name, Component, props });
  };

  const closeModal = () => setActive(null);

  return (
    <ModalContext.Provider
      value={{
        openModal,
        closeModal,
      }}
    >
      {children}
      {active && (
        <Dialog open onOpenChange={closeModal}>
          <DialogContent className="max-w-lg">
            <DialogTitle className="sr-only">{active.name}</DialogTitle>
            <DialogDescription className="sr-only">
              Модальное окно {active.name}
            </DialogDescription>
            <active.Component
              {...(active.props || {})}
              closeModal={closeModal}
            />
          </DialogContent>
        </Dialog>
      )}
    </ModalContext.Provider>
  );
};
