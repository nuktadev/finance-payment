"use client";

import Link from "next/link";
import { textConfig } from "@/locals";

const { site, nav } = textConfig.landing;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-primary-700 transition-colors hover:text-primary-500"
          aria-label={`${site.name} home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500 text-lg font-bold text-white">
            C
          </span>
          <span className="text-xl">{site.name}</span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {nav.links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium text-primary-700 transition-colors hover:text-primary-500"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#login"
            className="text-sm font-medium text-primary-700 transition-colors hover:text-primary-500"
          >
            {nav.logIn}
          </Link>
          <Link
            href="#signup"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
          >
            {nav.signUp}
          </Link>
        </div>
      </div>
    </header>
  );
}
