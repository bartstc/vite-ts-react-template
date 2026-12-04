import { QueryClient } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";

import { wishlistQuery } from "@/lib/api/wishlist/wishlist-query";
import { host } from "@/lib/http";
import { mswServer } from "@/test-lib/msw-server";

describe("wishlistQuery", () => {
  it("loads the authenticated user's wishlist", async () => {
    const productIds = ["product-1", "product-2"];
    let requestPath = "";

    mswServer.use(
      http.get(`${host}/wishlist`, ({ request }) => {
        requestPath = new URL(request.url).pathname;
        return HttpResponse.json(productIds);
      })
    );

    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    await expect(client.fetchQuery(wishlistQuery())).resolves.toEqual(
      productIds
    );
    expect(requestPath).toBe("/api/wishlist");
  });
});
