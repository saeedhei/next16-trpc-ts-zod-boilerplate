// src/server/routers/hello1.ts
import { publicProcedure, router } from '../trpc';
import { z } from 'zod';

export const hello1Router = router({
  getMessage: publicProcedure
    .input(z.object({ name: z.string().optional() }))
    .query(({ input }) => ({
      greeting: `Hello 1 ${input?.name ?? 'world'}`,
    })),
});