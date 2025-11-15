"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-black/60 backdrop-blur sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          StreamClone
        </Link>

        <nav className="flex gap-4 text-sm">
          <Link href="/" className="hover:text-gray-300">Home</Link>
          <span className="opacity-70">Login</span>
        </nav>
      </div>
    </header>
  );
}
