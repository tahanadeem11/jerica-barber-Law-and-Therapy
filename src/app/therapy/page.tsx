import type { Metadata } from "next";
import Image from "next/image";
import portrait from "@/assets/portraits/Jerica_Barber_Therapy.webp";
import whyPhoto from "@/assets/therapy images/untitled-design-33-.png";
import BookingForm from "@/components/therapy/BookingForm";
import TherapyFooter from "@/components/therapy/Footer";
import TherapyHeader from "@/components/therapy/Header";
import TherapyHero from "@/components/therapy/Hero";
import SwitchBar from "@/components/umbrella/SwitchBar";
import { serviceCount, serviceGroups, therapy, therapyFaqs } from "@/data/therapy";

export const metadata: Metadata = {
  title: "Jerica Barber Therapy & Wellness Services | Counseling in New York State",
  description: "Counseling for individuals, couples and families across New York State, by scheduled appointment.",
};

const reasons = [
  { title: "25+ years of experience", text: "Long experience in therapy and wellness, brought to every conversation." },
  { title: "Care shaped around you", text: "Your needs, your pace and your goals guide the work we do together." },
  { title: "Support for every stage", text: "Individuals, couples and families, through everyday stress and major life changes." },
  { title: "Faith, if you wish", text: "Spiritual counseling is optional and follows your own beliefs and preferences." },
  { title: "All of New York State", text: "Serving clients across the state, with appointments available 24/7 when scheduled." },
];

function Heading({ note, title, intro }: { note: string; title: string; intro?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-hand text-3xl text-wine">{note}</p>
      <h2 className="mt-1 font-calm text-4xl leading-tight font-semibold text-cocoa md:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-cocoa/70">{intro}</p>}
    </div>
  );
}

export default function TherapyPage() {
  return (
    <div className="bg-linen font-soft text-cocoa">
      <SwitchBar current="therapy" />
      <TherapyHeader />
      <main>
        <TherapyHero />

        <section id="t-about" className="px-5 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
            <div className="relative lg:self-start">
              <Image src={portrait} alt="Portrait of Jerica J. Barber, Licensed Mental Health Counselor" sizes="(min-width: 1024px) 540px, 90vw" className="h-auto w-full rounded-t-[12rem] rounded-b-[2rem] bg-white shadow-lg" />
              <p className="absolute bottom-6 left-0 -translate-x-2 rounded-3xl bg-wine px-6 py-4 text-center text-white shadow-xl">
                <span className="block font-calm text-4xl font-bold">25+</span>
                <span className="text-sm">years of experience</span>
              </p>
            </div>

            <div>
              <p className="font-hand text-3xl text-wine">Welcome, we are glad you are here</p>
              <h2 className="mt-1 font-calm text-4xl leading-tight font-semibold md:text-5xl">Support that feels personal, calm and human</h2>
              <p className="mt-6 text-lg leading-relaxed text-cocoa/75">
                I&rsquo;m <strong className="text-cocoa">Jerica (Ja-re-ka) J. Barber</strong>, a New York Licensed Mental Health Counselor. Asking for help takes courage, and my practice offers a space to talk openly about what you are facing, without pressure or judgment.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-cocoa/75">
                With more than 25 years of experience in therapy and wellness, I work with children, adolescents, adults and older adults, and offer individual, couples and family counseling shaped around you.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-4">
                {[[String(serviceCount), "Counseling services"], ["24/7", "By scheduled appointment"]].map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse rounded-3xl bg-blush px-6 py-5">
                    <dt className="text-cocoa/70">{label}</dt>
                    <dd className="font-calm text-4xl font-bold text-wine">{value}</dd>
                  </div>
                ))}
              </dl>
              <a href="#t-book" className="mt-8 inline-block rounded-full bg-wine px-8 py-4 font-extrabold text-white hover:bg-wine-dark">Request a Callback</a>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-[660px]">
            <p className="text-center font-hand text-3xl text-wine">Peace, Hope &amp; Restoration</p>
            {/* No autoplay permission is granted, so the player stays silent until the visitor presses Play. */}
            <iframe
              title="Peace, Hope & Restoration playlist on Apple Music"
              src="https://embed.music.apple.com/us/playlist/peace-hope-restoration/pl.u-8aAVZ5jHarXBEe"
              allow="encrypted-media *"
              sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
              loading="lazy"
              height={450}
              className="mt-3 block w-full overflow-hidden rounded-2xl bg-transparent"
            />
            <p className="mt-4 text-center">
              <a href="https://music.apple.com/us/playlist/peace-hope-restoration/pl.u-8aAVZ5jHarXBEe" target="_blank" rel="noopener noreferrer" className="border-b-2 border-wine pb-0.5 font-extrabold text-wine">
                Listen to my gospel music on Apple Music
              </a>
            </p>
          </div>
        </section>

        <section id="t-services" className="bg-white px-5 py-20 md:py-28">
          <Heading note="How we can help" title="Counseling Services" intro="Choose the area that sounds most like what you are going through." />
          <nav aria-label="Service groups" className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
            {serviceGroups.map((group) => (
              <a key={group.id} href={`#${group.id}`} className="rounded-full border border-wine/25 bg-linen px-5 py-2.5 font-bold text-wine transition hover:bg-wine hover:text-white">{group.label}</a>
            ))}
          </nav>

          <div className="mx-auto mt-16 max-w-6xl space-y-20 md:space-y-28">
            {serviceGroups.map((group, i) => {
              // 1st, 3rd...: text left, image right. 2nd, 4th...: image left, text right.
              const imageLeft = i % 2 === 1;
              return (
                <article key={group.id} id={group.id} className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={`group relative lg:sticky lg:top-28 ${imageLeft ? "" : "lg:order-last"}`}>
                    <span aria-hidden className={`absolute inset-0 rounded-[2.5rem] bg-blush ${imageLeft ? "-rotate-3" : "rotate-3"}`} />
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-lg">
                      <Image src={group.image} alt={group.alt} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-extrabold tracking-[0.18em] text-wine uppercase">{group.label}</p>
                    <h3 className="mt-2 font-calm text-3xl font-semibold md:text-4xl">{group.title}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-cocoa/70">{group.intro}</p>
                    <ul className="mt-6 space-y-3">
                      {group.services.map((service) => (
                        <li key={service.title} className="rounded-3xl border border-wine/10 bg-linen p-5 transition hover:border-wine/40 hover:shadow-md">
                          <h4 className="flex gap-3 text-lg font-extrabold">
                            <span aria-hidden className="text-wine">&#9829;</span>
                            {service.title}
                          </h4>
                          <p className="mt-1.5 pl-7 leading-relaxed text-cocoa/70">{service.text}</p>
                        </li>
                      ))}
                    </ul>
                    <a href="#t-book" className="mt-6 inline-block border-b-2 border-wine pb-0.5 font-extrabold text-wine">Request a Callback &rarr;</a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="t-why" className="bg-blush px-5 py-20 md:py-28">
          <Heading note="Why choose us" title="A place where you can breathe" />
          <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <div key={reason.title} className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-wine text-xl text-white">&#9829;</span>
                <h3 className="mt-5 font-calm text-2xl font-bold">{reason.title}</h3>
                <p className="mt-2 leading-relaxed text-cocoa/70">{reason.text}</p>
              </div>
            ))}
            <div className="relative min-h-64 overflow-hidden rounded-[2rem]">
              <Image src={whyPhoto} alt="A relaxed counseling conversation" fill sizes="(min-width: 1024px) 370px, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        <section id="t-faq" className="px-5 py-20 md:py-28">
          <Heading note="Good to know" title="Frequently Asked Questions" />
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {therapyFaqs.map((faq, i) => (
              <details key={faq.q} name="therapy-faq" open={i === 0} className="group rounded-3xl bg-white px-6 shadow-sm">
                <summary className="flex cursor-pointer list-none justify-between gap-4 py-5 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span aria-hidden className="text-2xl leading-none text-wine transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 leading-relaxed text-cocoa/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="t-book" className="px-5 pb-20 md:pb-28">
          <div className="mx-auto grid max-w-6xl gap-8 rounded-[2.5rem] bg-gradient-to-br from-wine to-wine-dark p-6 text-white md:p-12 lg:grid-cols-2">
            <div className="self-center">
              <p className="font-hand text-3xl text-peach">Whenever you are ready</p>
              <h2 className="mt-1 font-calm text-4xl font-semibold md:text-5xl">Request a Callback</h2>
              <p className="mt-4 text-lg text-white/85">{therapy.hours}.</p>
              <address className="mt-8 space-y-4 text-lg not-italic">
                <p><a href={therapy.phoneHref} className="font-extrabold hover:underline">{therapy.phone}</a></p>
                <p className="break-words"><a href={`mailto:${therapy.email}`} className="hover:underline">{therapy.email}</a></p>
                <p>{therapy.address[0]}<br />{therapy.address[1]}</p>
              </address>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <TherapyFooter />
    </div>
  );
}
