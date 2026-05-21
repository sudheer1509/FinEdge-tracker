# FinEdge - Personal Finance Tracker

FinEdge is a simple backend API to track your income and expenses. You can add transactions, view them, update them, and delete them. It also gives you a monthly summary of how much you earned, spent, and saved.

---

## What this app does

- Register and login with your email and password
- Add income or expense transactions
- View all your transactions or a single one
- Update or delete a transaction
- Get a summary of your income, expenses, and savings for the current month
- All routes (except register/login) are protected — you need to be logged in

---

## Tech used

- **Node.js** with **Express** — the server
- **MongoDB** with **Mongoose** — the database and data persistence layer (all transactions and users are stored in MongoDB collections)
- **JWT** — for login sessions
- **bcrypt** — for hashing passwords
- **Jest + Supertest** — for testing

## Data Persistence

All data is persisted in **MongoDB**:
- **`users`** collection — stores registered user accounts (hashed passwords, email)
- **`transactions`** collection — stores all income and expense records with type, category, amount, and date

---

## How to run it locally

**1. Clone the repo and install packages**
```bash
npm install
```

**2. Create a `.env` file** (copy from `.env.example` and fill in your values)
```
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_KEY=your_secret_key
```

**3. Start the server**
```bash
npm run dev
```

**4. Run tests**
```bash
npm test
```

---

## API Endpoints

> All endpoints except `/register`, `/login`, and `/health` require a JWT token in the `Authorization` header:
> ```
> Authorization: Bearer <token>
> ```

---

### Health

#### `GET /api/v1/health`
Check if the server is up and running.

**Request:** none

**Response `200`:**
```json
{
  "status": "ok"
}
```

---

### Auth

#### `POST /api/v1/register`
Create a new user account.

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```
**Response `201`:**
```json
{
  "_id": "661f...",
  "email": "user@example.com",
  "password": "<hashed>"
}
```

---

#### `POST /api/v1/login`
Login and receive a JWT token.

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```
**Response `200`:**
```json
{
  "token": "<jwt_token>"
}
```
> Token expires in **15 minutes**.

---

#### `POST /api/v1/logout`
Logout (client should discard the token).

**Request body:** none

**Response `200`:**
```json
{
  "message": "Logged out successfully"
}
```

---

### Transactions *(requires token)*

#### `POST /api/v1/transactions`
Add a new income or expense transaction.

**Request body:**
```json
{
  "type": "income",
  "category": "salary",
  "amount": 5000,
  "date": "2026-04-01"
}
```
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `type` | string | Yes | `"income"` or `"expense"` |
| `category` | string | Yes | e.g. `"food"`, `"salary"` |
| `amount` | number | Yes | Must be a positive number |
| `date` | date | No | Defaults to current date |

**Response `201`:**
```json
{
  "_id": "662a...",
  "type": "income",
  "category": "salary",
  "amount": 5000,
  "date": "2026-04-01T00:00:00.000Z"
}
```

---

#### `GET /api/v1/transactions`
Retrieve all transactions.

**Request:** no body, no query params

**Response `200`:**
```json
[
  { "_id": "662a...", "type": "expense", "category": "food", "amount": 200, "date": "..." },
  { "_id": "662b...", "type": "income", "category": "salary", "amount": 5000, "date": "..." }
]
```

---

#### `GET /api/v1/transactions/:id`
Get a single transaction by ID.

**URL param:** `:id` — MongoDB ObjectId of the transaction

**Response `200`:**
```json
{
  "_id": "662a...",
  "type": "expense",
  "category": "food",
  "amount": 200,
  "date": "2026-04-10T00:00:00.000Z"
}
```
**Response `404`:** `{ "message": "Transaction not found" }`

---

#### `PATCH /api/v1/transactions/:id`
Update one or more fields of a transaction.

**URL param:** `:id` — MongoDB ObjectId

**Request body** *(any updatable fields)*:
```json
{
  "amount": 250,
  "category": "groceries"
}
```

**Response `200`:** updated transaction object

**Response `404`:** `{ "message": "Transaction not found" }`

---

#### `DELETE /api/v1/transactions/:id`
Delete a transaction.

**URL param:** `:id` — MongoDB ObjectId

**Response `200`:**
```json
{
  "message": "Transaction deleted"
}
```
**Response `404`:** `{ "message": "Transaction not found" }`

---

### Summary & Analytics *(requires token)*

#### `GET /api/v1/summary`
Monthly income, expense, and savings.

**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `month` | number | Month (1–12). Defaults to current month. |
| `year` | number | Full year e.g. `2026`. Defaults to current year. |

**Response `200`:**
```json
{
  "income": 5000,
  "expense": 1800,
  "savings": 3200
}
```

---

#### `GET /api/v1/summary/analytics`
Total income, expenses, balance, and per-category breakdown — with optional filters.

**Query params:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `category` | string | none (all categories) | Filter by category e.g. `food`. |
| `startDate` | date | none (no lower bound) | Start of range e.g. `2026-01-01`. |
| `endDate` | date | none (no upper bound) | End of range e.g. `2026-04-30`. |

**Response `200`:**
```json
{
  "income": 5000,
  "expense": 2000,
  "balance": 3000,
  "byCategory": {
    "salary": { "income": 5000, "expense": 0 },
    "food":   { "income": 0,    "expense": 800 }
  }
}
```

---

#### `GET /api/v1/summary/trends`
Month-by-month income, expense, and savings for a full year (12 entries).

**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `year` | number | Full year e.g. `2026`. Defaults to current year. |

**Response `200`:**
```json
{
  "year": 2026,
  "trends": [
    { "month": 1, "income": 5000, "expense": 2000, "savings": 3000 },
    { "month": 2, "income": 4500, "expense": 1500, "savings": 3000 },
    ...
  ]
}
```

---

## Project Structure

```
FinEdge/
├── app.js                  # Express app setup
├── server.js               # Starts the server and connects to DB
├── routes/                 # URL definitions
├── controllers/            # Handles requests and responses
├── services/               # Business logic
├── models/                 # Database schemas
├── middleware/             # Auth, logging, validation, error handling
├── errors/                 # Custom error classes
└── tests/                  # Test files
```

---

## Notes

- Passwords are never stored as plain text — they are hashed using bcrypt
- JWT tokens expire after 15 minutes
- Errors are handled globally so every error returns a consistent response format

---

## Rate Limiting

FinEdge uses [`express-rate-limit`] to protect the API from abuse.

| Limiter | Applied To | Limit |
|---------|-----------|-------|
| Global | All routes | 100 requests per 15 minutes per IP |
| Auth | `POST /api/v1/login` only | 10 requests per 15 minutes per IP |

- The **global limiter** prevents any single IP from flooding the server.
- The **auth limiter** is stricter on the login route to block brute-force password attacks.
- When the limit is exceeded, the API responds with `429 Too Many Requests` and a message explaining the restriction.

---

## CORS

FinEdge uses the [`cors`] package to control which frontend origins can access the API.

- Allowed origin is configured via the `ALLOWED_ORIGIN` environment variable (defaults to `http://localhost:5173`)
- Allowed methods: `GET`, `POST`, `PATCH`, `DELETE`
- Allowed headers: `Content-Type`, `Authorization`
- CORS is applied as the first middleware so preflight `OPTIONS` requests are handled before anything else

To allow a different frontend URL, update `ALLOWED_ORIGIN` in the `.env` file.

---

## Middleware

| Middleware | File | Purpose |
|---|---|---|
| CORS | `app.js` (via `cors`) | Allows cross-origin requests from the configured frontend |
| JSON parser | `app.js` (via `express.json`) | Parses incoming JSON request bodies |
| Logger | `middleware/logger.js` | Logs method, URL, status code, and response time for every request |
| Global rate limiter | `middleware/rateLimiter.js` | Limits all IPs to 100 requests per 15 minutes |
| Auth limiter | `middleware/rateLimiter.js` | Limits login attempts to 10 per 15 minutes per IP |
| Auth | `middleware/auth.js` | Verifies JWT token on protected routes |
| Validate transaction | `middleware/validateTransaction.js` | Validates type, category, and amount before saving a transaction |
| Error handler | `middleware/errorHandler.js` | Catches all errors and returns a consistent JSON error response |
