import Image from "next/image";
import Link from "next/link";
import lawPhoto from "@/assets/services images/AdobeStock_317868703-scaled.webp";
import therapyPhoto from "@/assets/therapy images/shutterstock_1342444229.jpg";
import lawLogo from "@/assets/logo.png";
import therapyLogo from "@/assets/wellness logo .png";
import Credit from "@/components/Credit";
import { site } from "@/data/site";
import { therapy } from "@/data/therapy";

const practices = [
  {
    href: "/law",
    photo: lawPhoto,
    logo: lawLogo,
    logoAlt: site.name,
    logoClass: "h-16 w-auto",
    text: "Legal services for individuals, families and businesses in New York and California.",
    cta: "Visit the Law Office",
    phone: site.phone,
    phoneHref: site.phoneHref,
  },
  {
    href: "/therapy",
    photo: therapyPhoto,
    logo: therapyLogo,
    logoAlt: therapy.name,
    logoClass: "h-24 w-auto",
    text: "Counseling for individuals, couples and families across New York State.",
    cta: "Visit Therapy & Wellness",
    phone: therapy.phone,
    phoneHref: therapy.phoneHref,
  },
];

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col bg-white">
      <main className="flex flex-1 flex-col">
        <header className="px-5 py-5 text-center">
          <h1 className="font-serif text-3xl md:text-4xl">How can we help you?</h1>
          <p className="mt-1 text-lg text-ink/60">Choose a practice to continue.</p>
        </header>

        <div className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-5 pb-6 md:grid-cols-2 md:gap-6">
          {practices.map((practice) => (
            <article key={practice.href} className="group relative flex flex-col border border-line transition-colors hover:border-crimson">
              <div className="relative min-h-40 flex-1 overflow-hidden">
                <Image src={practice.photo} alt="" fill loading="eager" sizes="(min-width: 768px) 560px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col items-center px-6 pt-3 pb-4 text-center">
                <div className="flex h-24 items-center">
                  <Image src={practice.logo} alt={practice.logoAlt} loading="eager" sizes="200px" className={practice.logoClass} />
                </div>
                <p className="mt-2 max-w-sm leading-snug text-ink/70">{practice.text}</p>
                {/* The ::after layer makes the whole card clickable */}
                <Link href={practice.href} className="mt-3 bg-crimson px-7 py-3 font-semibold text-white transition-colors group-hover:bg-crimson-dark after:absolute after:inset-0">
                  {practice.cta} &rarr;
                </Link>
                <a href={practice.phoneHref} className="relative z-10 mt-2 text-ink/70 hover:text-crimson">
                  {practice.phone}
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="border-t border-line px-5 py-5 text-center text-sm text-ink/60">
        <p>{site.address.join(", ")}</p>
        <p className="mt-1">Attorney Advertising. Legal and counseling services are separate. In a crisis, call or text 988.</p>
        <Credit className="mt-4 border-t border-line pt-4" />
      </footer>
    </div>
  );
}
