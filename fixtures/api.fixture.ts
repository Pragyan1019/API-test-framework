import { test as baseTest } from "@playwright/test";
import { OrderAPI } from "../api/orders.api";
import { UserAPI } from "../api/users.api";
import { uniqueEmail } from "../data";

type Account = { email: string; password: string; token: string };

type ApiFixtures = {
  orderAPI: OrderAPI;
  userAPI: UserAPI;
  account: Account;
  authToken: string;
  cleanupTokens: string[];
  createdOrderIds: string[];
};

export const test = baseTest.extend<ApiFixtures>({
  userAPI: async ({ request, baseURL }, use) => {
    await use(new UserAPI(request, baseURL));
  },

  orderAPI: async ({ request, baseURL }, use) => {
    await use(new OrderAPI(request, baseURL));
  },

  // A new account per test, so parallel tests cannot delete each other's user.
  account: async ({ userAPI }, use) => {
    const email = uniqueEmail("fixture.user@example.com");
    const password = "SecurePass123";
    await userAPI.create({ email, name: "Fixture User", password });
    const { token } = await userAPI.login({ email, password });

    await use({ email, password, token });

    await userAPI.deleteMe(token);
  },

  authToken: async ({ account }, use) => {
    await use(account.token);
  },

  // Tests push the token of any user they create; the accounts are deleted afterwards.
  cleanupTokens: async ({ userAPI }, use) => {
    const tokens: string[] = [];
    await use(tokens);
    await Promise.all(tokens.map((token) => userAPI.deleteMe(token)));
  },

  createdOrderIds: async ({ orderAPI, authToken }, use) => {
    const ids: string[] = [];
    await use(ids);
    await Promise.all(ids.map((id) => orderAPI.delete(id, authToken)));
  },
});

export { expect } from "@playwright/test";
