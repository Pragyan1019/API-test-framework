# User API Testing Framework

A data-driven API testing framework built with **Playwright** and **TypeScript**, with CI/CD via GitHub Actions.

---

## Project Structure

```
├── .github/workflows/
│   └── playwright.yml          # Runs tests on every push and pull request
├── api/
│   ├── base.api.ts             # Core HTTP handler — builds requests with dynamic headers and base URL
│   └── users.api.ts            # User-specific API methods (create, get, update, delete)
├── data/
│   ├── auth.data.json          # Login credentials and auth payloads
│   └── user.data.json          # Test inputs and expected responses
├── fixtures/
│   └── api.fixture.ts          # Injects API instances and auth tokens into tests
├── tests/
│   ├── authentication.spec.ts  # Login and auth test cases
│   └── user.spec.ts            # User CRUD test cases
├── .env                        # Optional BASE_URL override (not committed to Git)
├── data.ts                     # Shared TypeScript types
├── playwright.config.ts        # Playwright settings (base URL, timeouts, reporters)
└── package.json                # Dependencies and run scripts
```

---

## Test Scenarios

### Authentication
| Scenario | Expected |
|---|---|
| Login with valid email and password | 200 + token returned |
| Login with wrong password | 401 Unauthorized |
| Login with unregistered email | 401 Unauthorized |
| Login with empty email | 400 Bad Request |
| Login with empty password | 400 Bad Request |
| Login with invalid email format | 400 Bad Request |

### Create User
| Scenario | Expected |
|---|---|
| Valid name, email, and password | 201 Created |
| Duplicate email | 409 Conflict |
| Missing name | 400 Bad Request |
| Name too short | 400 Bad Request |
| Name too long (30+ characters) | 400 Bad Request |
| Missing password | 400 Bad Request |
| Password too short (under 6 chars) | 400 Bad Request |
| Invalid email format | 400 Bad Request |
| Empty email field | 400 Bad Request |

### Get User
| Scenario | Expected |
|---|---|
| Valid user ID with auth token | 200 + correct user data |
| Request without token | 401 Unauthorized |

### Update User
| Scenario | Expected |
|---|---|
| Update name, email, phone, company with valid token | 200 Success |
| Update with invalid or expired token | 401 Unauthorized |

### Delete User
| Scenario | Expected |
|---|---|
| Delete user with valid credentials | 200 — account removed |
| Delete an already-deleted user | 401 / 404 response |

---

## Running Tests

Tests run against the public [Notes API](https://practice.expandtesting.com/notes/api/api-docs/) by default. Each test creates its own user with a unique email and deletes it afterwards. The order tests are skipped because this API has no `/orders` endpoint.

```bash
npm install                         # Install dependencies
npx playwright test                 # Run all tests
npx playwright test --reporter=html # Run with HTML report
```

---

## Tech Stack

**Playwright** · **TypeScript** · **GitHub Actions**