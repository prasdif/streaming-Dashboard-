import "./globals.css";
import { ReactNode } from "react";
import Header from "@/app/components/Header";

export const metadata = {
  title: "Streaming Dashboard",
  description: "A streaming-style dashboard built with Next.js 14",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
