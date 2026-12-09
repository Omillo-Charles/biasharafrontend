"use client";

import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e3f0] bg-white">
      <nav
        aria-label="Primary navigation"
        className="relative mx-auto flex h-[64px] max-w-[1180px] items-center justify-between px-3.5 md:h-[76px] md:px-8 lg:h-[92px] lg:px-10"
      >
        <a
          href="/"
          aria-label="Biashara Softwares home"
          className="flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5e17eb]"
        >
          <Image
            src="/assets/logo.png"
            alt="Biashara Softwares"
            width={280}
            height={85}
            priority
            className="h-auto w-[110px] md:w-[150px] lg:w-[188px]"
          />
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-sm text-[13px] font-semibold text-[#5b5475] transition-colors hover:text-[#5e17eb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5e17eb]"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="hidden lg:block">
          <a
            href="/quote"
            className="rounded-[10px] bg-[#5e17eb] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_5px_14px_rgba(94,23,235,0.16)] transition-colors hover:bg-[#4d10c9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5e17eb]"
          >
            Get a quote
          </a>
        </div>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="grid h-9 w-9 place-items-center rounded-[8px] border border-[#dcd8e8] text-[#1d0b45] transition-colors hover:bg-[#f4edff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e17eb] md:h-11 md:w-11 lg:hidden"
        >
          {isMenuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full border-b border-[#e7e3f0] bg-white px-5 py-5 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-[1180px] flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-[8px] px-3 py-3 text-[15px] font-semibold text-[#1d0b45] hover:bg-[#f4edff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e17eb]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/quote"
              onClick={() => setIsMenuOpen(false)}
              className="mt-3 rounded-[10px] bg-[#5e17eb] px-5 py-3 text-center text-[15px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e17eb]"
            >
              Get a quote
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}