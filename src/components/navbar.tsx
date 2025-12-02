// components/Navbar.tsx
'use client';

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50 bg-gray-800 text-white shadow-lg">

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              width={48}
              height={48}
              alt="Logo"
              className="rounded-full border-2 border-white"
            />
          </div>

          {/* Links */}
          <div className="flex items-center gap-8 md:gap-12 lg:gap-16">
            <Link href="/" className={`font-medium hover:text-green-200 ${pathname === "/" ? "text-white font-bold underline" : ""}`}>
              Home
            </Link>
            <Link href= "/Services" className={`font-medium hover:text-green-200 ${pathname === "/Services" ? "text-white font-bold underline" : ""}`}>
              Services
            </Link>
            <Link href="/about" className={`font-medium hover:text-green-200 ${pathname === "/about" ? "text-white font-bold underline" : ""}`}>
              About
            </Link>
            <Link href="/contact" className={`font-medium hover:text-green-200 ${pathname === "/contact" ? "text-white font-bold underline" : ""}`}>
              Contact
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}