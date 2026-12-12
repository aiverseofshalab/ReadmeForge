"use client";

import React from "react";
import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_LINKS = [
  { href: "#product", label: "Product" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#templates", label: "Templates" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  return (
    <header
      className="sticky top-0 z-40 border-b border-hairline backdrop-blur-md"
      style={{ backgroundColor: "var(--bg-nav-glass)" }}
    >
      <div className="mx-auto grid h-14 max-w-container grid-cols-2 items-center px-6 md:grid-cols-3">
        <div className="flex items-center justify-start">
          <Link
            href="/"
            className="inline-flex h-9 items-center rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Wordmark />
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2.5">
          <ThemeToggle />
          <Link
            href="/builder"
            className="inline-flex h-9 items-center justify-center rounded-control bg-accent px-3.5 text-[14px] font-medium text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
