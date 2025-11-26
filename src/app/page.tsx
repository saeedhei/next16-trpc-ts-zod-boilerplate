// src\app\page.tsx
import { createCaller } from '@/server/router';

export default async function ServerPage() {
 const caller = createCaller();
const hello1Data = await caller.hello1.getMessage({ name: 'Saeed' });
  const hello2Data = await caller.hello2.getMessage({ name: 'Ali' });

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold">tRPC with Next.js 16 - Server Page</h1>

      <p className="text-blue-600">{hello1Data.greeting}</p>
      <p className="text-green-600">{hello2Data.greeting}</p>
    </div>
  );
}


// 'use client';

// import { trpc } from '../lib/trpc';

// export default function Page() {
//   const hello1Query = trpc.hello1.getMessage.useQuery({ name: 'Saeed' });
//   const hello2Query = trpc.hello2.getMessage.useQuery({ name: 'Ali' });

//   if (hello1Query.isLoading || hello2Query.isLoading) {
//     return <p>Loading...</p>;
//   }

//   if (hello1Query.error || hello2Query.error) {
//     return <p>Error loading data</p>;
//   }

//   return (
//     <div className="p-6 space-y-4">
//       <h1 className="text-xl font-bold">tRPC with Next.js 16 - Nested Routers</h1>

//       <p className="text-blue-600">{hello1Query.data?.greeting}</p>
//       <p className="text-green-600">{hello2Query.data?.greeting}</p>
//     </div>
//   );
// }
