# 🚀 Developer Guide -- Next.js 16 + tRPC + TypeScript + Zod Boilerplate

This boilerplate provides a clean and scalable architecture using:

-   **Next.js 16 (App Router)**
-   **tRPC v10**
-   **TypeScript**
-   **Zod**
-   **React Server Components**
-   **Server Actions**

The goal is to help developers quickly build type-safe full-stack
applications.

------------------------------------------------------------------------

# 📁 Project Structure

    src/
    ├── app/
    │   ├── api/trpc/[trpc]/route.ts   ← TRPC API route (Next.js App Router)
    │   ├── layout.tsx                 ← Application layout
    │   └── page.tsx                   ← Main page
    │
    ├── server/
    │   ├── trpc.ts                    ← Initialize TRPC (only once)
    │   ├── router.ts                  ← appRouter (root router)
    │   ├── context.ts                 ← createContext (auth/db/session)
    │   └── routers/
    │       ├── hello1.ts              ← Example router 1
    │       └── hello2.ts              ← Example router 2
    │
    ├── lib/
    │   └── trpc.ts                    ← tRPC React client
    │
    └── components/
        └── trpc-provider.tsx          ← TRPC provider for React

------------------------------------------------------------------------

# 🧩 Architecture Overview

This setup ensures **end-to-end type safety**:\
Types flow seamlessly *from backend routers to frontend React
components*, without needing REST endpoints or manual typing.

------------------------------------------------------------------------

# 🛠 Backend Structure (`/server`)

## 1. `server/trpc.ts`

Initializes tRPC **once**:

``` ts
export const t = initTRPC.context<Context>().create();
```

Used across all routers to create `router()` and `procedure()`.

------------------------------------------------------------------------

## 2. `server/context.ts`

Runs for every incoming request.\
Extend this for things like:

-   Authentication
-   Database connections
-   Request metadata

``` ts
export function createContext() {
  return {};
}
```

------------------------------------------------------------------------

## 3. `server/routers/*.ts` (Feature Routers)

Example (`hello1.ts`):

``` ts
export const hello1Router = t.router({
  greet: t.procedure.query(() => "Hello from Router 1"),
});
```

Each router should handle a specific domain/feature.

------------------------------------------------------------------------

## 4. `server/router.ts` (Root Router)

Combines all feature routers:

``` ts
export const appRouter = t.router({
  hello1: hello1Router,
  hello2: hello2Router,
});

export type AppRouter = typeof appRouter;
```

------------------------------------------------------------------------

# 🌐 API Endpoint (`api/trpc/[trpc]/route.ts`)

This connects Next.js ↔ tRPC:

    /api/trpc/<procedureName>

Next.js handles dynamic routing using `[trpc]`.

------------------------------------------------------------------------

# 💻 Frontend Structure

## 1. `lib/trpc.ts` (Client)

``` ts
export const api = createTRPCReact<AppRouter>();
```

Used in React components as:

``` tsx
api.hello1.greet.useQuery()
```

------------------------------------------------------------------------

## 2. `components/trpc-provider.tsx`

Wraps React components to enable tRPC queries:

``` tsx
<TRPCReactProvider>
  {children}
</TRPCReactProvider>
```

------------------------------------------------------------------------

# 🔥 Usage Examples

## Client Component (uses hooks)

``` tsx
"use client";
import { api } from "@/lib/trpc";

export default function Demo() {
  const { data } = api.hello1.greet.useQuery();
  return <div>{data}</div>;
}
```

------------------------------------------------------------------------

## Server Component (direct router calling)

``` tsx
import { appRouter } from "@/server/router";
import { createContext } from "@/server/context";

export default async function Page() {
  const caller = appRouter.createCaller(await createContext());
  const message = await caller.hello2.greet();
  return <div>{message}</div>;
}
```

------------------------------------------------------------------------

# 📦 Adding a New Router

## 1. Create file:

`src/server/routers/users.ts`

``` ts
export const usersRouter = t.router({
  list: t.procedure.query(() => ["A", "B"]),
});
```

## 2. Register in root router:

``` ts
users: usersRouter,
```

Done --- fully typed API everywhere.

------------------------------------------------------------------------

# ▶️ Scripts

    npm install
    npm run dev
    npm run build

------------------------------------------------------------------------

# 🎯 Summary

This boilerplate provides:

-   📌 **End-to-end type safety**
-   ⚡ **Zero REST boilerplate**
-   🧩 **Modular router architecture**
-   🔌 **RSC + Server Actions compatibility**
-   🎯 **Perfect for scalable full-stack apps**
