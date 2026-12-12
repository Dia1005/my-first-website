"use client";

import { useEffect } from "react";
import { cartStore } from "@/lib/cart-store";

/** Empties the bag once the server has verified payment. */
export function ClearCart() {
  useEffect(() => cartStore.clear(), []);
  return null;
}
