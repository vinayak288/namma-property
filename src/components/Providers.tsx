"use client";

import React from "react";
import { AuthProvider } from "@/lib/auth-context";
import { PropertyProvider } from "@/lib/property-context";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <PropertyProvider>{children}</PropertyProvider>
    </AuthProvider>
  );
}
