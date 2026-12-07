"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import windowChairs from "@/assets/therapy images/9e4addc5-172d-4b1c-adfa-980261c32b9b-scaled.webp";
import brightRoom from "@/assets/therapy images/cspp-counselor-talking-with-patient.jpeg";
import warmSmile from "@/assets/therapy images/shutterstock_1342444229.jpg";
import openTalk from "@/assets/therapy images/0x0.webp";
import { therapy } from "@/data/therapy";

const slides = [
  { image: warmSmile, note: "You are welcome here" },
  { image: windowChairs, note: "Take all the time you need" },
  { image: brightRoom, note: "Your story matters" },
  { image: openTalk, note: "One conversation at a time" },
];

export default function TherapyHero() {
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setSlide((s) => ({ active: (s.active + 1) % slides.length, previous: s.active })), 6000);
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section id="t-top" className="relative flex min-h-[620px] items-center overflow-hidden bg-cocoa text-white md:h-[calc(100svh-7rem)] md:max-h-[760px]">
      {slides.map((slide, i) => (
        <div key={slide.note} aria-hidden className={`absolute inset-0 transition-opacity duration-[1500ms] ${i === active ? "opacity-100" : "opacity-0"}`}>
          <Image src={slide.image} alt="" fill sizes="100vw" loading="eager" fetchPriority={i === 0 ? "high" : "auto"} className={`object-cover ${i === active || i === previous ? "hero-zoom" : ""}`} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2c0a0c]/95 via-[#4a1418]/70 to-[#4a1418]/10" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-14 pb-28">
        <p className="rise font-hand text-4xl text-peach">{slides[active].note}</p>
        <h1 className="rise mt-2 max-w-2xl font-calm text-5xl leading-[1.05] font-semibold md:text-7xl [animation-delay:120ms]">A warm, safe space to heal and grow</h1>
        <p className="rise mt-6 max-w-lg text-lg leading-relaxed text-white/90 [animation-delay:240ms]">
          Personalized counseling for individuals, couples and families across {therapy.area}.
        </p>
        <div className="rise mt-9 flex flex-wrap gap-4 [animation-delay:360ms]">
          <a href="#t-book" className="rounded-full bg-white px-8 py-4 font-extrabold text-wine shadow-lg transition hover:-translate-y-0.5 hover:bg-blush">Request an Appointment</a>
          <a href="#t-services" className="rounded-full border-2 border-white/70 px-8 py-3.5 font-extrabold transition hover:bg-white/15">Find Your Support</a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-6xl items-center justify-end px-5 pb-10">
          {slides.map((slide, i) => (
            <button key={slide.note} type="button" aria-label={`Show slide ${i + 1}`} aria-current={i === active} onClick={() => setSlide((s) => (i === s.active ? s : { active: i, previous: s.active }))} className="cursor-pointer px-1 py-3">
              <span className={`block h-2 rounded-full transition-all ${i === active ? "w-8 bg-peach" : "w-2 bg-white/60"}`} />
            </button>
          ))}
          <button type="button" onClick={() => setPaused(!paused)} className="ml-3 cursor-pointer text-sm text-white/80 hover:text-white">{paused ? "Play" : "Pause"}</button>
        </div>
      </div>
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 -bottom-px h-6 w-full fill-linen md:h-8">
        <path d="M0 40V22C240 -6 480 -6 720 18s480 24 720-2V40Z" />
      </svg>
    </section>
  );
}
