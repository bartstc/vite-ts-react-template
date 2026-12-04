import type { FastifyInstance } from "fastify";

import { authenticate } from "@/plugins/auth.js";
import {
  addWishlistProductHandler,
  getWishlistHandler,
  removeWishlistProductHandler,
  type WishlistProductBody,
} from "@/modules/wishlist/wishlist.handlers.js";

export async function wishlistRoutes(app: FastifyInstance): Promise<void> {
  app.get("/api/wishlist", { preHandler: authenticate }, getWishlistHandler);
  app.put<{ Body: WishlistProductBody }>(
    "/api/wishlist",
    { preHandler: authenticate },
    addWishlistProductHandler
  );
  app.delete<{ Params: { productId: string } }>(
    "/api/wishlist/:productId",
    { preHandler: authenticate },
    removeWishlistProductHandler
  );
}
