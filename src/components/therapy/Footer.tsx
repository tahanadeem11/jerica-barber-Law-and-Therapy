import Image from "next/image";
import logo from "@/assets/wellness logo .png";
import Credit from "@/components/Credit";
import { serviceGroups, therapy, therapyNav } from "@/data/therapy";

export default function TherapyFooter() {
  return (
    <footer className="border-t-4 border-wine bg-[#241214] px-5 pt-16 pb-8 text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr_1.1fr]">
        <div>
          <div className="inline-block rounded-2xl bg-white p-4">
            <Image src={logo} alt={`${therapy.name}, ${therapy.organization}`} sizes="170px" className="w-40" />
          </div>
          <p className="mt-5 max-w-xs leading-relaxed">Counseling for individuals, couples and families across {therapy.area}.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-calm text-xl font-bold text-white">Explore</h2>
          <ul className="mt-4 space-y-2">
            {therapyNav.map((link) => (
              <li key={link.href}><a href={link.href} className="hover:text-white">{link.label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-calm text-xl font-bold text-white">Services</h2>
          <ul className="mt-4 space-y-2">
            {serviceGroups.map((group) => (
              <li key={group.id}><a href={`#${group.id}`} className="hover:text-white">{group.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-calm text-xl font-bold text-white">Contact</h2>
          <address className="mt-4 space-y-3 not-italic">
            <p>{therapy.address[0]}<br />{therapy.address[1]}</p>
            <p><a href={therapy.phoneHref} className="hover:text-white">{therapy.phone}</a></p>
            <p className="break-words"><a href={`mailto:${therapy.email}`} className="hover:text-white">{therapy.email}</a></p>
            <p>{therapy.hours}</p>
          </address>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-white/15 pt-6 text-sm leading-relaxed">
        <p>
          <strong className="text-white">This is not a crisis service.</strong> If you are in crisis, call or text{" "}
          <a href="tel:988" className="font-bold text-white">988</a>. In an emergency, call 911.
        </p>
        <p className="mt-2">{therapy.name} &middot; {therapy.organization}</p>
        <Credit className="mt-6 border-t border-white/15 pt-6" />
      </div>
    </footer>
  );
}
