import { mutationOptions } from "@tanstack/react-query";

import { httpService } from "@/lib/http";
import { Logger } from "@/lib/logger";
import { UnknownError } from "@/lib/types/unknown-error";

export interface WishlistProductPayload {
  productId: string;
}

export const addWishlistProductMutationOptions = mutationOptions({
  mutationFn: async (payload: WishlistProductPayload): Promise<void> => {
    try {
      await httpService.put<void, WishlistProductPayload>("wishlist", payload);
    } catch (error) {
      Logger.error("Failed to add wishlist product", error as Error);
      throw new UnknownError();
    }
  },
});

export const removeWishlistProductMutationOptions = mutationOptions({
  mutationFn: async (productId: string): Promise<void> => {
    try {
      await httpService.delete<void>(`wishlist/${productId}`);
    } catch (error) {
      Logger.error("Failed to remove wishlist product", error as Error);
      throw new UnknownError();
    }
  },
});
