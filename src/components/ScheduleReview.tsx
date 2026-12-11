"use client";

import type { FormEvent } from "react";
import { services, site } from "@/data/site";

const field = "mt-1.5 w-full border border-line bg-white px-4 py-3 font-normal text-ink outline-none focus:border-crimson focus:ring-1 focus:ring-crimson";
const term = "text-sm tracking-widest text-white/65 uppercase";

// The site has no server yet, so the form opens a pre-filled email in the visitor's mail app.
function sendRequest(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = `Legal consultation request: ${data.get("service")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `State: ${data.get("state")}`,
    `Practice area: ${data.get("service")}`,
    "",
    String(data.get("message") || "(No details provided)"),
  ].join("\n");
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ScheduleReview() {
  return (
    <section id="schedule" className="bg-cream px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl shadow-lg lg:grid-cols-5">
        <div className="bg-crimson p-8 text-white md:p-12 lg:col-span-2">
          <p className="font-script text-4xl text-white/80">Get Started</p>
          <h2 className="mt-1 font-serif text-3xl md:text-4xl">Request a Legal Consultation</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85">
            Tell us briefly what you need help with. Appointments must be scheduled in advance.
          </p>
          <dl className="mt-9 space-y-6">
            <div>
              <dt className={term}>Phone</dt>
              <dd className="text-xl"><a href={site.phoneHref} className="hover:underline">{site.phone}</a></dd>
            </div>
            <div>
              <dt className={term}>Email</dt>
              <dd className="text-xl break-words"><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></dd>
            </div>
            <div>
              <dt className={term}>Office</dt>
              <dd className="text-lg">{site.address[0]}<br />{site.address[1]}</dd>
            </div>
            <div>
              <dt className={term}>Availability</dt>
              <dd className="text-lg">{site.hours}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={sendRequest} className="grid content-center gap-5 bg-white p-8 sm:grid-cols-2 md:p-12 lg:col-span-3">
          <label className="font-semibold">
            Full name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="font-semibold">
            Phone number
            <input name="phone" type="tel" required autoComplete="tel" className={field} />
          </label>
          <label className="font-semibold">
            State
            <select name="state" className={field}>
              <option>New York</option>
              <option>California</option>
              <option>Other</option>
            </select>
          </label>
          <label className="font-semibold">
            Practice area
            <select name="service" className={field}>
              {services.map((service) => (
                <option key={service.id}>{service.title}</option>
              ))}
            </select>
          </label>
          <label className="font-semibold sm:col-span-2">
            How can we help? <span className="font-normal text-ink/55">(optional)</span>
            <span id="message-note" className="mt-1 block text-sm font-normal text-ink/60">
              A brief description is enough. Please do not include confidential details.
            </span>
            <textarea name="message" rows={4} aria-describedby="message-note" className={field} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="w-full cursor-pointer bg-crimson py-4 font-semibold text-white transition hover:bg-crimson-dark">
              Open Email App to Send Request
            </button>
            <p className="mt-3 text-sm text-ink/60">
              This opens your email app with your details filled in, so you can review and send it. Contacting the office does not
              create an attorney-client relationship.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
