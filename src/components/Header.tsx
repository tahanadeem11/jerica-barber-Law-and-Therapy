"use client";

import Image from "next/image";
import { useState } from "react";
import logo from "@/assets/logo.png";
import { navLinks, site } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="shrink-0">
          <Image src={logo} alt={site.name} loading="eager" sizes="150px" className="h-14 w-auto" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="font-semibold text-ink/80 transition hover:text-crimson">
              {link.label}
            </a>
          ))}
          <a href={site.phoneHref} className="bg-crimson px-5 py-2.5 font-semibold text-white transition hover:bg-crimson-dark">
            Call {site.phone}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="border border-line px-4 py-2 font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white px-5 py-3 lg:hidden">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 font-semibold">
              {link.label}
            </a>
          ))}
          <a href={site.phoneHref} className="mt-3 block bg-crimson py-3 text-center font-semibold text-white">
            Call {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
