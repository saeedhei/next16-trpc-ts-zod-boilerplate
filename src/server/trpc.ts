// src/server/trpc.ts
import { initTRPC } from '@trpc/server';

const t = initTRPC.create();

export const publicProcedure = t.procedure;
export const router = t.router;
export const mergeRouters = t.mergeRouters;
export type Context = typeof t extends infer T ? T extends { ctx: infer C } ? C : never : never;