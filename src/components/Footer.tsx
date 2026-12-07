import Image from "next/image";
import logo from "@/assets/logo-light.png";
import Credit from "@/components/Credit";
import { navLinks, services, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t-4 border-crimson bg-ink px-5 pt-16 pb-8 text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr_1.1fr]">
        <div>
          <Image src={logo} alt={site.name} sizes="220px" className="h-20 w-auto" />
          <p className="mt-5 max-w-xs leading-relaxed">Personalized legal services for individuals, families and businesses in {site.areas}.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-serif text-lg text-white">Explore</h2>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}><a href={link.href} className="hover:text-white">{link.label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-serif text-lg text-white">Practice Areas</h2>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.id}><a href={`#${service.id}`} className="hover:text-white">{service.title}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-lg text-white">Contact</h2>
          <address className="mt-4 space-y-3 not-italic">
            <p>{site.address[0]}<br />{site.address[1]}</p>
            <p><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></p>
            <p className="break-words"><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></p>
            <p>{site.hours}</p>
          </address>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-white/15 pt-6 text-sm leading-relaxed">
        <p>
          <strong className="text-white">Attorney Advertising.</strong> The information on this website is for general purposes
          only and is not legal advice. Viewing this site or contacting the office does not create an attorney-client
          relationship. {site.attorney} is licensed in New York and California.
        </p>
        <Credit className="mt-6 border-t border-white/15 pt-6" />
      </div>
    </footer>
  );
}
