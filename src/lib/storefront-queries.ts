import { queryOptions } from "@tanstack/react-query";
import { readStorefront } from "./storefront.functions";
export function storefrontQuery(slug: string) {
  return queryOptions({
    queryKey: ["storefront", slug],
    queryFn: () => readStorefront({ data: { slug } }),
    staleTime: 30000,
  });
}
