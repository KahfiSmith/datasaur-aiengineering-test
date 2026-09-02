import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/app/query-client";
import { AuthProvider } from "@/context/auth-provider";
import type { WithChildren } from "@/types";

export function AppProviders({ children }: WithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{children}</AuthProvider>
    </QueryClientProvider>
  );
}
