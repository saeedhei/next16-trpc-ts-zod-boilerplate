// src/server/router.ts
import { router } from './trpc';
import { hello1Router } from './routers/hello1';
import { hello2Router } from './routers/hello2';

export const appRouter = router({
  hello1: hello1Router,
  hello2: hello2Router,
});

export const createCaller = () => appRouter.createCaller({});

export type AppRouter = typeof appRouter;