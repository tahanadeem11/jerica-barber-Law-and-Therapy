import SectionHeading from "@/components/SectionHeading";
import { faqs } from "@/data/site";

export default function Faq() {
  return (
    <section id="faq" className="px-5 py-20 md:py-28">
      <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" />
      <div className="mx-auto mt-12 max-w-3xl border-t border-line">
        {faqs.map((faq, i) => (
          <details key={faq.q} name="faq" open={i === 0} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-serif text-lg [&::-webkit-details-marker]:hidden">
              {faq.q}
              <span aria-hidden className="text-2xl text-crimson transition group-open:rotate-45">+</span>
            </summary>
            <p className="pb-6 text-lg leading-relaxed text-ink/70">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
