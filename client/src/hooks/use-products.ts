import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useProducts(search?: string) {
  return useQuery({
    queryKey: [api.products.list.path, search],
    queryFn: async () => {
      // Build URL with query params manually since buildUrl only handles path params
      const url = new URL(api.products.list.path, window.location.origin);
      if (search) {
        url.searchParams.set("search", search);
      }
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch products");
      return api.products.list.responses[200].parse(await res.json());
    },
  });
}
