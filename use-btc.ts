import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

export function useBtcStatus() {
  return useQuery({
    queryKey: [api.btc.status.path],
    queryFn: async () => {
      try {
        const res = await fetch(api.btc.status.path, { credentials: "omit" });
        if (!res.ok) {
          throw new Error(`Failed to fetch BTC status: ${res.status}`);
        }
        const data = await res.json();
        // Parse with Zod matching the routes contract
        return api.btc.status.responses[200].parse(data);
      } catch (error) {
        console.error("[useBtcStatus] Polling Error:", error);
        throw error;
      }
    },
    // Poll every 10 seconds for live updates
    refetchInterval: 10000,
    staleTime: 5000,
    retry: 2,
  });
}
