"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import familyWide from "@/assets/services images/Family Law ef.jpg";
import { services, site } from "@/data/site";

const slideIds = ["immigration", "family", "estate", "business", "counseling"];
// The family slide uses a different photo, so the figures stay clear of the headline.
const slides = slideIds
  .map((id) => services.find((service) => service.id === id)!)
  .map((slide) => (slide.id === "family" ? { ...slide, image: familyWide } : slide));

export default function HeroSlideshow() {
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 });
  const [paused, setPaused] = useState(false);

  const goTo = (index: number) => setSlide((s) => (index === s.active ? s : { active: index, previous: s.active }));

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(
      () => setSlide((s) => ({ active: (s.active + 1) % slides.length, previous: s.active })),
      6000,
    );
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section id="top" className="relative flex min-h-[600px] items-center overflow-hidden bg-ink text-white md:h-[calc(100svh-5rem)] md:max-h-[780px]">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority={i === 0 ? "high" : "auto"}
            className={`object-cover ${i === active || i === previous ? "hero-zoom" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/30" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 pb-28">
        <p className="font-semibold tracking-[0.2em] text-rose uppercase">Attorney serving {site.areas}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.15] md:text-6xl">
          Clear legal guidance for you, your family and your business
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
          Personalized legal services that help you understand your options, protect your interests and move forward with clarity.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#schedule" className="bg-crimson px-7 py-3.5 font-semibold transition hover:bg-crimson-dark">
            Request a Legal Consultation
          </a>
          <a href="#services" className="border border-white/60 px-7 py-3.5 font-semibold transition hover:bg-white hover:text-ink">
            View Practice Areas
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pb-6">
          <a href={`#${slides[active].id}`} className="font-serif text-lg hover:underline">
            {slides[active].title}
          </a>
          <div className="flex items-center">
            {slides.map((slide, i) => (
              <button key={slide.id} type="button" onClick={() => goTo(i)} aria-label={`Show ${slide.title} slide`} aria-current={i === active} className="cursor-pointer px-1 py-3">
                <span className={`block h-1 transition-all ${i === active ? "w-8 bg-rose" : "w-4 bg-white/50"}`} />
              </button>
            ))}
            <button type="button" onClick={() => setPaused(!paused)} className="ml-3 cursor-pointer text-sm text-white/80 hover:text-white">
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
