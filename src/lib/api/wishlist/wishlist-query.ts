import { queryOptions } from "@tanstack/react-query";

import { httpService } from "@/lib/http";

import { wishlistQueryKeys } from "./wishlist-query-keys";

export const wishlistQuery = () =>
  queryOptions({
    queryKey: wishlistQueryKeys.current(),
    queryFn: (): Promise<string[]> => httpService.get<string[]>("wishlist"),
  });
