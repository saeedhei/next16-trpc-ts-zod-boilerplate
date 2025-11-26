// src/server/routers/user.ts   ← فایل جدید

import { router, publicProcedure } from '../trpc';
import { z } from 'zod';

// اگر بعداً بخوای فقط ادمین بتونه ببینه، اینو استفاده می‌کنی
// import { adminProcedure } from '../procedures';  ← بعداً اضافه می‌کنیم

export const userRouter = router({
  // آمار کلی کاربران
  getUserStats: publicProcedure.query(async () => {
    // اینجا بعداً از Prisma یا DB استفاده می‌کنی
    // مثال: await prisma.user.groupBy({ ... })

    return {
      data: {
        total: 123,
        byRole: {
          student: 98,
          teacher: 20,
          admin: 5,
        },
      },
    };
  }),

  // لیست کاربران (با pagination بعداً بهترش می‌کنیم)
  getUsers: publicProcedure
    .input(
      z.object({
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(100).default(20),
        role: z.enum(['student', 'teacher', 'admin']).optional(),
        search: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const { page, limit, role, search } = input;

      // اینجا بعداً از DB می‌خونی
      // const users = await prisma.user.findMany({ where: {...}, skip, take })

      const mockUsers = [
        { id: 1, name: 'سعید احمدی', role: 'student', email: 'saeed@example.com' },
        { id: 2, name: 'علی رضایی', role: 'teacher', email: 'ali@example.com' },
        // ...
      ];

      return {
        data: mockUsers,
        pagination: {
          page,
          limit,
          total: 123,
          totalPages: Math.ceil(123 / limit),
        },
      };
    }),

  // یه procedure دیگه هم اضافه کنیم که بعداً مفید باشه
  getUserById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      // await prisma.user.findUnique({ where: { id: input.id } })

      return {
        data: {
          id: input.id,
          name: 'سعید احمدی',
          email: 'saeed@example.com',
          role: 'student' as const,
          createdAt: new Date(),
        },
      };
    }),
});