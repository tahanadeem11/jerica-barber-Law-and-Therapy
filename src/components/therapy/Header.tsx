"use client";

import Image from "next/image";
import { useState } from "react";
import mark from "@/assets/wellness-mark.png";
import { therapy, therapyNav } from "@/data/therapy";

export default function TherapyHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-wine/10 bg-linen/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#t-top" aria-label={therapy.name} className="flex items-center gap-2.5">
          <Image src={mark} alt="" loading="eager" sizes="58px" className="h-14 w-auto" />
          <span className="leading-none">
            <span className="block font-calm text-2xl font-bold text-ink">Jerica Barber</span>
            <span className="mt-1 block text-[0.65rem] font-extrabold tracking-[0.14em] text-wine uppercase">Therapy &amp; Wellness Services</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {therapyNav.map((link) => (
            <a key={link.href} href={link.href} className="font-bold text-cocoa/80 hover:text-wine">{link.label}</a>
          ))}
          <a href={therapy.phoneHref} className="rounded-full bg-wine px-5 py-2.5 font-bold text-white hover:bg-wine-dark">Call {therapy.phone}</a>
        </nav>

        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-full border border-wine/30 px-4 py-2 font-bold text-wine lg:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-wine/10 px-5 py-3 lg:hidden">
          {therapyNav.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3 font-bold">{link.label}</a>
          ))}
          <a href={therapy.phoneHref} className="block rounded-full bg-wine py-3 text-center font-bold text-white">Call {therapy.phone}</a>
        </nav>
      )}
    </header>
  );
}
