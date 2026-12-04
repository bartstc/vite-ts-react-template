export const wishlistQueryKeys = {
  all: ["wishlist"] as const,
  current: () => [...wishlistQueryKeys.all, "current"] as const,
};
