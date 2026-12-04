import { expect, test } from "@playwright/test";

import { API_URL } from "@e2e/api/api-url";

const helloWorldResponse = { message: "Hello World" };

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Hello World API contracts", () => {
  test("GET /api/hello-world-1 is public and returns the exact contract", async ({
    request,
  }) => {
    const response = await request.get(`${API_URL}/hello-world-1`);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(helloWorldResponse);
  });

  test("GET /api/hello-world-2 is public and returns the exact contract", async ({
    request,
  }) => {
    const response = await request.get(`${API_URL}/hello-world-2`);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(helloWorldResponse);
  });
});
