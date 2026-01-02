import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function usePlastics() {
  return useQuery({
    queryKey: [api.plastics.list.path],
    queryFn: async () => {
      const res = await fetch(api.plastics.list.path);
      if (!res.ok) throw new Error("Failed to fetch plastic types");
      return api.plastics.list.responses[200].parse(await res.json());
    },
  });
}

export function usePlastic(id: number) {
  return useQuery({
    queryKey: [api.plastics.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.plastics.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch plastic details");
      return api.plastics.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}
