Social Commerce Backend Prototype

A modular Express.js service demonstrating User Authentication, Wallet Management (simulating OnePipe integration), and Call Signaling logic.

Technical Stack (Real Names & Conventional Terms)

Runtime Environment: Node.js

Web Framework: Express.js (RESTful API architecture)

Database: PostgreSQL

ORM: Sequelize (Object-Relational Mapping)

Authentication: JWT (JSON Web Token) Bearer Strategy

External Integration: OnePipe API (Mocked v2/transact flow)

State Tracking: Signaling (Non-streaming session management)

Database Management (Sequelize CLI)

Before running the application, you must initialize the database schema and populate it with initial data.

1. Execute Migrations

To create the tables in your PostgreSQL instance (Users, Wallets, Transactions, CallSessions):

npx sequelize-cli db:migrate


2. Populate Seed Data

To insert the mock/demo data into the database:

npx sequelize-cli db:seed:all


3. Rollback (If needed)

To undo the last migration or seed:

npx sequelize-cli db:migrate:undo
npx sequelize-cli db:seed:undo


Testing Order & API Documentation

1. Authentication (Public Routes)

These endpoints generate a Short-lived Access Token.

POST /api/auth/signup

Description: Creates a new user identity and automatically provisions a linked Wallet.

Body:

{ 
  "username": "testuser", 
  "email": "test@example.com", 
  "password": "password123" 
}


Returns: { "message": "User created", "token": "JWT_STRING_HERE" }

POST /api/auth/login

Description: Validates credentials against stored records.

Body:

{ "email": "test@example.com", "password": "password123" }


Returns: { "message": "Login successful", "token": "JWT_STRING_HERE" }

2. Wallet Management (Protected Routes)

Requires Header: Authorization: Bearer <token>

POST /api/wallet/fund

Description: Simulates a deposit using the OnePipe collect flow.

Body: { "amount": 5000 }

Logic: Creates a pending transaction -> Calls OnePipe -> Updates Wallet balance -> Marks transaction successful.

3. Call Signaling (Protected Routes)

Requires Header: Authorization: Bearer <token>

POST /api/calls/initiate

Description: Starts a call session between a caller (from token) and a receiver.

Body: { "receiverId": 2 }

Returns: The created CallSession object with an id.

PATCH /api/calls/:id/state

Description: Updates the signaling state of an active session.

Path Parameter: :id (The CallSession ID)

Body: { "status": "connected" } OR { "status": "ended" }

Logic: Setting status to connected sets startedAt. Setting it to ended sets endedAt.

Troubleshooting

Cleartext-to-TLS Error: If you see SSL routines:OPENSSL_internal:WRONG_VERSION_NUMBER, ensure your database connection string matches your local Postgres SSL settings (usually ssl: false).

Casting Errors: If you get a cannot be cast automatically to type uuid error, it means the database and the Sequelize model types have drifted. Run npx sequelize-cli db:migrate:undo:all followed by db:migrate to reset the schema.