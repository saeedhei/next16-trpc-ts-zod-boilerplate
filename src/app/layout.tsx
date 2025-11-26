// src\app\layout.tsx
import "./globals.css"; // global styles
import { TRPCProvider } from '../components/trpc-provider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TRPCProvider>{children}</TRPCProvider>
      </body>
    </html>
  );
}