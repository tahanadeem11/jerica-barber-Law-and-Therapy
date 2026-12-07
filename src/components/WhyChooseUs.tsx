import SectionHeading from "@/components/SectionHeading";

const reasons = [
  { title: "Personalized Service", text: "Your circumstances shape the advice. We take time to understand your situation and your goals." },
  { title: "Clear Communication", text: "Legal matters explained in everyday language, so you can make informed decisions." },
  { title: "Two-State Licensing", text: "Licensed in New York and California, and admitted to the U.S. District Court for the Northern District of California." },
  { title: "Broad Practice", text: "Individuals, families, businesses and nonprofits can bring a range of concerns to one office." },
  { title: "Flexible Appointments", text: "Available 24/7 by scheduled appointment, to fit around work and family commitments." },
  { title: "Consultation First", text: "Understand your rights and options before deciding whether broader representation is needed." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-ink px-5 py-20 text-white md:py-28">
      <SectionHeading eyebrow="Why Choose Us" title="Guidance you can understand" light />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, i) => (
          <div key={reason.title} className="border border-white/15 p-8 transition hover:-translate-y-1 hover:border-rose">
            <p className="font-serif text-3xl text-rose">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 font-serif text-xl">{reason.title}</h3>
            <p className="mt-3 leading-relaxed text-white/70">{reason.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
