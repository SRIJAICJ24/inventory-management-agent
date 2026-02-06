"use client";

import { useSyncExternalStore, useCallback } from "react";
import { store } from "@/lib/store";

export function useStore() {
  const subscribe = useCallback(
    (callback: () => void) => store.subscribe(callback),
    []
  );

  const products = useSyncExternalStore(
    subscribe,
    () => store.getProducts(),
    () => store.getProducts()
  );

  const activityLog = useSyncExternalStore(
    subscribe,
    () => store.getActivityLog(),
    () => store.getActivityLog()
  );

  return {
    products,
    activityLog,
    totalValue: store.getTotalValue(),
    totalItems: store.getTotalItems(),
    lowStockProducts: store.getLowStockProducts(),
    outOfStockProducts: store.getOutOfStockProducts(),
    updateProduct: store.updateProduct.bind(store),
    addProduct: store.addProduct.bind(store),
    deleteProducts: store.deleteProducts.bind(store),
    reorderProduct: store.reorderProduct.bind(store),
    processCommand: store.processCommand.bind(store),
  };
}
