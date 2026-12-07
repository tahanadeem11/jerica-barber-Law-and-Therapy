import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="bg-cream px-5 py-20 md:py-28">
      <SectionHeading
        eyebrow="Our Services"
        title="Practice Areas"
        intro="Focused legal help across eight areas, explained in plain language so you know what to expect."
      />

      <div className="mx-auto mt-14 max-w-6xl space-y-10 md:space-y-14">
        {services.map((service, i) => {
          // 1st, 3rd...: text left, image right. 2nd, 4th...: image left, text right.
          const imageLeft = i % 2 === 1;
          return (
            <article key={service.id} id={service.id} className="group grid bg-white shadow-sm ring-1 ring-line lg:grid-cols-2">
              <div className={`relative min-h-64 overflow-hidden sm:min-h-80 ${imageLeft ? "" : "lg:order-last"}`}>
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-center p-7 md:p-12">
                <p className="font-serif text-crimson">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-serif text-2xl md:text-3xl">{service.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink/85">{service.summary}</p>
                <p className="mt-3 leading-relaxed text-ink/65">{service.detail}</p>
                <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-crimson" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#schedule" className="mt-7 self-start border-b-2 border-crimson pb-0.5 font-semibold text-crimson hover:text-crimson-dark">
                  Discuss your matter &rarr;
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
