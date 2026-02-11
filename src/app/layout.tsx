'use client';

import "./globals.css";
import { SessionProvider } from "next-auth/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="text-black">
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
