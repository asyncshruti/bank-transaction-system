# 🏦 Bank Transaction System

A production-style **banking backend** built with **Node.js, Express and MongoDB**. It shows how real banking systems handle authentication, accounts, credit/debit transactions and ledgers while keeping data consistent, secure and auditable.

---

## ✨ Features

- **Authentication & Security**
  - User registration and login
  - Password hashing with **bcrypt**
  - **JWT** authentication with cookie support (`cookie-parser`)
  - Auth middleware to protect private routes
  - **Token blacklist** so logged-out tokens cannot be reused
- **Account Management**
  - Create bank accounts linked to authenticated users
  - Account status check before every transaction
- **Transaction Processing**
  - Credit and debit operations
  - Transactions start in a **pending** state and complete only after validation
- **Ledger System**
  - Every transaction creates ledger entries
  - Balance is **derived from the ledger** using MongoDB **aggregation pipelines** (not stored as a single number), giving accuracy and a full audit trail
- **Idempotency Validation**
  - Prevents duplicate transactions caused by retries or repeated requests
- **Email Notifications**
  - Registration and transaction emails using **Nodemailer**
- **Balance API**
  - Fetch real-time balance computed from ledger data

---

## 🛠️ Tech Stack

| Category | Technology |
| --- | --- |
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT, bcrypt, cookie-parser |
| Email | Nodemailer |
| Config | dotenv |
| API Testing | Postman |

---

## 📁 Project Structure

```
bank-transaction-system/
├── src/
│   ├── config/         # Database & app configuration
│   ├── models/         # User, Account, Transaction, Ledger, Blacklist
│   ├── controllers/    # Business logic
│   ├── routes/         # API routes
│   ├── middleware/     # Auth middleware
│   ├── services/       # Email service
│   └── app.js
├── server.js
├── .env
└── package.json
```

> Folder names may differ slightly in your code. Update this section to match your actual structure.

---

## 🧩 Database Models

- **User**: name, email (regex validated), hashed password
- **Account**: linked user, status, currency
- **Transaction**: from/to account, amount, status (`PENDING`, `COMPLETED`, `FAILED`), idempotency key
- **Ledger**: account, transaction, amount, type (`CREDIT` / `DEBIT`)
- **Blacklist**: invalidated JWT tokens

---

## 🔄 How a Transaction Works

1. User sends a transfer request with an **idempotency key**
2. Server validates the request and checks the key was not used before
3. Sender and receiver account status is verified
4. Sender balance is calculated from the **ledger** (aggregation pipeline)
5. Transaction is created in **PENDING** state
6. Debit and credit ledger entries are written
7. Transaction is marked **COMPLETED**
8. Email notification is sent to the user

---

## 🔌 API Endpoints

> Update these paths to match your routes.

### Auth
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |
| POST | `/api/auth/logout` | Logout and blacklist token |

### Accounts
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/accounts` | Create a new account |
| GET | `/api/accounts/balance/:accountId` | Get account balance |

### Transactions
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/transactions` | Create a new transaction |

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18 or above)
- MongoDB Atlas account (or local MongoDB)
- Email account for Nodemailer (e.g. Gmail app password)

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/bank-transaction-system.git

# Go to the project folder
cd bank-transaction-system

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root folder:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

### Run the Project

```bash
npm start
```

Server will run at `http://localhost:3000`.

---

## 🧪 Testing

Test the APIs with **Postman**. Login first, and the JWT cookie will be used automatically for protected routes.

---

## 🚀 Deployment

The project can be deployed on platforms like **Render** or **Railway**. Set the same environment variables in the hosting dashboard and use your MongoDB Atlas connection string.

---

## 📚 What You Will Learn

- Schema design for users, accounts, transactions and ledgers
- How credit and debit operations flow end to end
- Why ledgers matter for data consistency
- Idempotency in financial APIs
- Building secure REST APIs with JWT and middleware

---

## 🤝 Contributing

Contributions are welcome. Fork the repo, create a branch, and open a pull request.

