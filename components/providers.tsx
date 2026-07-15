"use client";

import { SessionProvider } from "next-auth/react";
import { ShopProvider } from "./ShopContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider basePath="/api/auth">
      <ShopProvider>{children}</ShopProvider>
    </SessionProvider>
  );
}
