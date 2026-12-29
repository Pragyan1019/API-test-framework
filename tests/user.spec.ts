import { expect, test } from "../fixtures/api.fixture";
import { User_Data, UserPayload, uniqueEmail } from "../data";

test.describe("User API", () => {
  User_Data.createUser.valid.forEach(({ scenario, name, email, password }: UserPayload) => {
    test(`[Valid]-${scenario}`, async ({ userAPI, cleanupTokens }) => {
      const newEmail = uniqueEmail(email);
      const user = await userAPI.create({ email: newEmail, name, password });
      const { token } = await userAPI.login({ email: newEmail, password });
      cleanupTokens.push(token);

      expect(user).toMatchObject({ email: newEmail, name });
    });
  });

  User_Data.createUser.invalid.forEach(({ scenario, name, email, password, expectedError }) => {
    test(`[Invalid]-${scenario}`, async ({ userAPI, account }) => {
      // The duplicate case needs an email that is already registered.
      const testEmail = expectedError === "409" ? account.email : email;
      await expect(
        userAPI.create({ email: testEmail, name, password }),
      ).rejects.toThrow(`[${expectedError}]`);
    });
  });

  User_Data.getUser.valid.forEach(({ scenario }) => {
    test(`[Valid]-${scenario}`, async ({ userAPI, account }) => {
      const user = await userAPI.getById(account.token);
      expect(user.email).toBe(account.email);
    });
  });

  User_Data.getUser.invalid.forEach(({ scenario, token, expectedError }) => {
    test(`[Invalid]-${scenario}`, async ({ userAPI }) => {
      await expect(userAPI.getById(token)).rejects.toThrow(`[${expectedError}]`);
    });
  });

  User_Data.updateUser.valid.forEach(({ scenario, name, phoneNumber, companyName }) => {
    test(`[Valid]-${scenario}`, async ({ userAPI, account }) => {
      const updated = await userAPI.update({ name, companyName, phoneNumber }, account.token);
      expect(updated).toMatchObject({ name });
    });
  });

  User_Data.updateUser.invalid.forEach(({ scenario, token, name, phoneNumber, companyName, expectedError }) => {
    test(`[Invalid]-${scenario}`, async ({ userAPI }) => {
      await expect(
        userAPI.update({ name, companyName, phoneNumber }, token),
      ).rejects.toThrow(`[${expectedError}]`);
    });
  });

  User_Data.deleteUser.valid.forEach(({ scenario, name, email, password }) => {
    test(`[Valid]-${scenario}`, async ({ userAPI }) => {
      const newEmail = uniqueEmail(email);
      await userAPI.create({ email: newEmail, name, password });
      const { token } = await userAPI.login({ email: newEmail, password });

      await userAPI.deleteMe(token);
      await expect(userAPI.getById(token)).rejects.toThrow("[401]");
    });
  });

  User_Data.deleteUser.invalid.forEach(({ scenario, name, email, password, expectedError }) => {
    test(`[Invalid]-${scenario}`, async ({ userAPI }) => {
      const newEmail = uniqueEmail(email);
      await userAPI.create({ email: newEmail, name, password });
      const { token } = await userAPI.login({ email: newEmail, password });

      await userAPI.deleteMe(token);
      await expect(userAPI.deleteMe(token)).rejects.toThrow(`[${expectedError}]`);
    });
  });
});
