// src/server/routers/hello2.ts
import { publicProcedure, router } from '../trpc';
import { z } from 'zod';

export const hello2Router = router({
  getMessage: publicProcedure
    .input(z.object({ name: z.string().optional() }))
    .query(({ input }) => ({
      greeting: `Hello 2 ${input?.name ?? 'world'}`,
    })),
});