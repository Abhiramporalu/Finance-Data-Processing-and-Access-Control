# Finance Dashboard Application

This is a full-stack MERN application developed for the Finance Data Processing and Access Control Backend assessment.

## Features Built
- **Backend**: Node.js, Express, TypeScript, Mongoose/MongoDB, Zod validation.
- **Frontend**: ReactJS, Vite, TypeScript, Lucide Icons, modern premium UI (glassmorphism themes).
- **Authentication**: JWT-based stateless auth.
- **Roles & Permissions (RBAC)**: Supports `ADMIN`, `ANALYST`, and `VIEWER` roles.
  - `ADMIN`: Can manage records (create, delete, read).
  - `ANALYST`: Can read records and dashboard summary.
  - `VIEWER`: Can only view the dashboard summary.
- **Dynamic Summaries**: Aggregates records intelligently.

## Running Locally

### Prerequisites
- Node.js (v16+)
- MongoDB (Running locally on `mongodb://127.0.0.1:27017` or configurable via `.env`)

### 1. Backend Setup
1. Open a terminal and navigate to the `backend/` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the database seed script to populate data and test accounts:
   ```bash
   npm run seed
   ```
4. Start the development server (runs on `http://localhost:5001`):
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a separate terminal and navigate to the `frontend/` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React app:
   ```bash
   npm run dev
   ```

## Test Accounts
After running `npm run seed` in the backend, the following accounts and credentials will be available:
- **Admin**: `admin@finance.com` / `password123`
- **Analyst**: `analyst@finance.com` / `password123`
- **Viewer**: `viewer@finance.com` / `password123`

## Assumptions Made
1. Given the requirement constraint, MongoDB Compass is to be used as the DB layer.
2. We used a header-based auth flow (`Authorization: Bearer <token>`) using JWT from the backend.
3. The frontend was built with standard CSS classes and variables rather than Tailwind as per strict instructions against it unless explicitly specified.

---

*Authored by Antigravity*
