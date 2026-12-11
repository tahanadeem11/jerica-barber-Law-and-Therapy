"use client";

import type { FormEvent } from "react";
import { therapy } from "@/data/therapy";

const field = "mt-1.5 w-full rounded-xl border border-wine/20 bg-white px-4 py-3 font-normal outline-none focus:border-wine focus:ring-1 focus:ring-wine";

// Deliberately asks for no health details, because ordinary email is not a secure channel for them.
function sendRequest(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = [`Name: ${data.get("name")}`, `Phone: ${data.get("phone")}`, `Best time to reach me: ${data.get("time")}`].join("\n");
  window.location.href = `mailto:${therapy.email}?subject=${encodeURIComponent("Callback request")}&body=${encodeURIComponent(body)}`;
}

export default function BookingForm() {
  return (
    <form onSubmit={sendRequest} className="grid content-center gap-5 rounded-3xl bg-white p-7 text-cocoa md:p-10">
      <label className="font-extrabold">
        Your name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="font-extrabold">
        Phone number
        <input name="phone" type="tel" required autoComplete="tel" className={field} />
      </label>
      <label className="font-extrabold">
        Best time to reach you
        <select name="time" className={field}>
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Evening</option>
        </select>
      </label>
      <button type="submit" className="cursor-pointer rounded-full bg-wine py-4 font-extrabold text-white hover:bg-wine-dark">Request a Callback by Email</button>
      <p className="text-sm text-ink/60">
        This opens your email app with your details filled in. Press Send there to submit your request, and we will call you back.
        Please do not send personal health details by email.
      </p>
    </form>
  );
}
