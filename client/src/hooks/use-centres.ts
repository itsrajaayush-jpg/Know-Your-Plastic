import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useCentres(city?: string) {
  return useQuery({
    queryKey: [api.centres.list.path, city],
    queryFn: async () => {
      const url = new URL(api.centres.list.path, window.location.origin);
      if (city) {
        url.searchParams.set("city", city);
      }

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch collection centres");
      return api.centres.list.responses[200].parse(await res.json());
    },
  });
}
