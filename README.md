# College Discovery Platform

A modern College Discovery Platform built with Next.js 14 App Router, TypeScript, TailwindCSS, Prisma, PostgreSQL, and NextAuth.

## Features

- Server-side college listing with search, filters, sorting, and Prisma `skip`/`take` pagination.
- College detail pages with overview, courses, placements, reviews, and graceful optional-field fallbacks.
- URL-driven comparison at `/colleges/compare?ids=id1,id2,id3`.
- Credentials-based demo sign-in with protected saved-college APIs.
- Loading skeletons and error boundaries for all primary pages.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL`.

3. Create the database tables and seed 45 Indian colleges:

   ```bash
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

The demo credentials flow accepts any valid email and creates a user record automatically.
