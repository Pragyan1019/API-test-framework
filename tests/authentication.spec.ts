import { expect, test } from "../fixtures/api.fixture";
import { Auth_Data, UserPayload, uniqueEmail } from "../data";

test.describe("Authentication", () => {
  Auth_Data.valid.forEach(({ scenario, name, email, password }: UserPayload) => {
    test(`Valid-${scenario}`, async ({ userAPI, cleanupTokens }) => {
      const newEmail = uniqueEmail(email);
      await userAPI.create({ email: newEmail, name, password });
      const loginUser = await userAPI.login({ email: newEmail, password });
      cleanupTokens.push(loginUser.token);

      expect(loginUser.email).toBe(newEmail);
      expect(loginUser.token).toBeTruthy();
    });
  });

  Auth_Data.invalid.forEach(({ scenario, email, password, expectedError }: UserPayload) => {
    test(`Invalid-${scenario}`, async ({ userAPI }) => {
      await expect(
        userAPI.login({ email, password }),
      ).rejects.toThrow(`[${expectedError}]`);
    });
  });
});
