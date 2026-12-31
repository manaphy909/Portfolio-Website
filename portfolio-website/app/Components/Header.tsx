"use client";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isExpanded, navMenuToggle] = useState(false);

  return (
    <header className="sticky top-0 z-50 font-bold text-(--brand-palette-5) border-b bg-(--brand-palette-3) font-gaegu px-8">
      <div className="relative flex h-16 w-full items-center justify-between sm:h-20">
        <Link
          href="/"
          className="relative z-10 text-lg font-extrabold text-(--brand-palette-1)"
        >
          Zayd Chowdhury
        </Link>
        <nav className="ml-auto space-x-8 md:flex items-center flex-col lg:flex-row hidden">
          <Link href="/" className="hover:bg-(--brand-palette-1) rounded px-2">
            Home
          </Link>
          <Link
            href="/Documents/Zayd_Chowdhury_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-(--brand-palette-1) rounded px-2"
          >
            Resume
          </Link>
          <Link
            href="/Portfolio"
            className="hover:bg-(--brand-palette-1) rounded px-2"
          >
            Portfolio
          </Link>
          <Link
            href="/#Contact"
            className="hover:bg-(--brand-palette-1) rounded px-2"
          >
            Contact
          </Link>
        </nav>
        <button
          onClick={() => navMenuToggle(!isExpanded)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full transition-colors hover:bg-white md:hidden"
        >
          <span className="w-5 h-0.5 bg-current"></span>
          <span className="w-5 h-0.5 bg-current"></span>
          <span className="w-5 h-0.5 bg-current"></span>
        </button>
      </div>
      <nav
        data-active={isExpanded}
        className="mx-auto max-w-6xl grid-cols-2 gap-2 border-t border-(--brand-palette-6)/10 pb-4 pt-3 hidden md:hidden max-md:data-[active=true]:grid data-[active=false]:hidden"
      >
        <Link href="/" className="hover:bg-(--brand-palette-1) rounded px-2">
          Home
        </Link>
        <Link
          href="/Documents/Zayd_Chowdhury_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:bg-(--brand-palette-1) rounded px-2"
        >
          Resume
        </Link>
        <Link
          href="/Portfolio"
          className="hover:bg-(--brand-palette-1) rounded px-2"
        >
          Portfolio
        </Link>
        <Link
          href="/About"
          className="hover:bg-(--brand-palette-1) rounded px-2"
        >
          About
        </Link>
      </nav>
    </header>
  );
}
