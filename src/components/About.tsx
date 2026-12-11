import Image from "next/image";
import portrait from "@/assets/portraits/Jerica_Barber_Law.webp";

const stats = [
  { value: "6+", label: "Years of experience in law" },
  { value: "2", label: "State licenses: NY & CA" },
  { value: "24/7", label: "By scheduled appointment" },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        {/* Shown at the photo's own proportions so the original framing is kept, not cropped. */}
        <div className="relative mx-auto mb-4 w-full max-w-[380px]">
          <span className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-crimson" />
          <Image
            src={portrait}
            alt="Portrait of attorney Jerica J. Barber in a green suit"
            sizes="380px"
            className="relative h-auto w-full"
          />
        </div>

        <div>
          <p className="font-script text-4xl text-crimson">About the Office</p>
          <h2 className="mt-1 font-serif text-3xl leading-tight md:text-[2.6rem]">Personal attention for the matters that affect your life</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            The Law Office of Jerica Barber provides personalized legal services focused on helping individuals, families and
            businesses understand their options, protect their interests and navigate legal matters with clarity.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            Attorney <strong>Jerica (Ja-re-ka) J. Barber, Esq.</strong> is licensed to practice law in <strong>New York and California</strong> and is admitted to the{" "}
            <strong>United States District Court for the Northern District of California</strong>.
          </p>
          <a href="#schedule" className="mt-8 inline-block bg-crimson px-7 py-3.5 font-semibold text-white transition hover:bg-crimson-dark">
            Request a Legal Consultation
          </a>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-5">
        <dl className="grid gap-px border-y border-line bg-line sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse bg-white px-5 py-7 text-center">
              <dt className="mt-1 text-ink/70">{stat.label}</dt>
              <dd className="font-serif text-4xl text-crimson">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
