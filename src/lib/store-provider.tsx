"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { AppStore, store,AppDispatch } from "@/redux/store"; // Importa sua store

interface StoreProviderProps {
  children: React.ReactNode;
}

// Para Next.js App Router, a recomendação é usar uma store por requisição,
// mas para apps cliente simples, uma única store global é suficiente.
// Usamos useRef para garantir que a store seja criada apenas uma vez.
export default function StoreProvider({ children }: StoreProviderProps) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = store;
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
