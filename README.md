# ShopSphere — Next.js E-Commerce Web App (Folders 1–13)

A full-stack Next.js App Router e-commerce web application built across Topics 01 to 13 (setup, routing, layouts, server/client components, data fetching & UI states, rendering strategies, caching & revalidation, forms & validation, Server Actions, API Route Handlers, MongoDB & Mongoose, and custom signed-cookie authentication & authorization).

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS + global CSS (`src/app/globals.css`)
- **Database:** MongoDB with Mongoose (`src/lib/mongodb.ts`, `src/models/`)
- **Authentication:** Custom signed HTTP-only cookie sessions (HMAC-SHA256 via `node:crypto`) with `bcryptjs`
- **Validation & Forms:** Zod, React Hook Form (`@hookform/resolvers`), native Server Actions

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` using `.env.example`:
   ```env
   STORE_NAME="ShopSphere"
   NEXT_PUBLIC_STORE_NAME="ShopSphere"
   MONGODB_URI="mongodb://localhost:27017/ecommerce_dev"
   DATABASE_URL="mongodb://localhost:27017/ecommerce_dev"
   AUTH_SECRET="replace-with-a-random-secret"
   ```

3. Seed MongoDB:
   ```bash
   npm run seed
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Test Accounts (Seeded by `npm run seed`)

- **Admin Account:** `admin@shopsphere.com` / `Admin@123` (role: `ADMIN`)
- **Customer Account:** `user@shopsphere.com` / `User@123` (role: `USER`)
- **Second Customer (for ownership testing):** `other@shopsphere.com` / `User@123` (role: `USER`)
