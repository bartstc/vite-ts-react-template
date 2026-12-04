import type { FastifyReply, FastifyRequest } from "fastify";

import { getDb } from "@/db/database.js";

export interface WishlistProductBody {
  productId: string;
}

export async function getWishlistHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const db = await getDb();
  const wishlist = db.data.wishlists.find(
    (entry) => entry.userId === request.user.userId
  );
  reply.send(wishlist?.productIds ?? []);
}

export async function addWishlistProductHandler(
  request: FastifyRequest<{ Body: WishlistProductBody }>,
  reply: FastifyReply
): Promise<void> {
  const { productId } = request.body;
  const db = await getDb();
  const product = db.data.products.find((entry) => entry.id === productId);

  if (!product) {
    reply.code(404).send({ message: "Product not found" });
    return;
  }

  await db.update((data) => {
    const wishlist = data.wishlists.find(
      (entry) => entry.userId === request.user.userId
    );

    if (wishlist) {
      if (!wishlist.productIds.includes(productId)) {
        wishlist.productIds = [...wishlist.productIds, productId];
      }
      return;
    }

    data.wishlists.push({
      userId: request.user.userId,
      productIds: [productId],
    });
  });

  reply.code(204).send();
}

export async function removeWishlistProductHandler(
  request: FastifyRequest<{ Params: { productId: string } }>,
  reply: FastifyReply
): Promise<void> {
  const db = await getDb();

  await db.update((data) => {
    const wishlist = data.wishlists.find(
      (entry) => entry.userId === request.user.userId
    );

    if (wishlist) {
      wishlist.productIds = wishlist.productIds.filter(
        (productId) => productId !== request.params.productId
      );
    }
  });

  reply.code(204).send();
}
