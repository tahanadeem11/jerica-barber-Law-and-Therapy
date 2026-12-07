import immigration from "@/assets/services images/Immigration Law 2.jpg";
import family from "@/assets/services images/Family Laww.jpg";
import estate from "@/assets/services images/023_Conseils-droits_AdobeStock_284557154_1920x1080.jpg";
import traffic from "@/assets/services images/employment-law.jpg";
import injury from "@/assets/services images/legal-suport.webp";
import business from "@/assets/services images/ffb71c80-e437-4152-8c25-7665ee2f18fc-h.jpeg";
import criminal from "@/assets/services images/orig (1).jpg";
import counseling from "@/assets/services images/AdobeStock_317868703-scaled.webp";

export const site = {
  name: "The Law Office of Jerica Barber",
  attorney: "Jerica J. Barber, Esq.",
  phone: "(703) 594-9875",
  phoneHref: "tel:+17035949875",
  email: "Law@jericabarber.org",
  address: ["300 International Dr, Suite 100", "Williamsville, NY 14221"],
  areas: "New York & California",
  hours: "Available 24/7 by scheduled appointment",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#faq", label: "FAQ" },
  { href: "#schedule", label: "Contact" },
];

export const services = [
  {
    id: "immigration",
    title: "Immigration Law",
    summary: "Legal guidance and representation in immigration matters, for individuals and families working toward their next step in the United States.",
    detail: "Immigration filings turn on eligibility, timing and documentation. We help you understand which options may be open to you, prepare what is required and respond to concerns as they come up.",
    items: ["Family-based immigration", "Waivers", "Adjustment of status", "Consular processing", "Related immigration concerns"],
    image: immigration,
    alt: "Judge's gavel resting on an immigration law book",
  },
  {
    id: "family",
    title: "Family Law",
    summary: "Assistance with family-related legal matters, handled with care and a clear explanation of where you stand.",
    detail: "Family matters are personal. We work to help you understand your rights and obligations, put agreements in writing and move forward with as much clarity as possible.",
    items: ["Divorce", "Separation agreements", "Uncontested matrimonial matters", "Property issues", "Other family law concerns"],
    image: family,
    alt: "Paper figures of a family in front of a gavel and scales of justice",
  },
  {
    id: "estate",
    title: "Estate Planning",
    summary: "Preparation and review of estate-planning documents that help individuals and families organize their affairs.",
    detail: "A thoughtful plan protects your interests and makes your wishes clear. Whether you are creating documents for the first time or revisiting older ones, we help you plan for the future.",
    items: ["Document preparation", "Review of existing documents", "Organizing your affairs", "Protecting your family's interests", "Planning for the future"],
    image: estate,
    alt: "Attorney and client reviewing and signing documents",
  },
  {
    id: "traffic",
    title: "Traffic Law",
    summary: "Representation and legal guidance regarding traffic citations and moving violations, where representation is permitted.",
    detail: "A ticket can affect more than your wallet. We review the citation with you, explain the possible consequences and discuss how you may respond.",
    items: ["Traffic citations", "Moving violations", "Related traffic matters", "Review of your options"],
    image: traffic,
    alt: "Client discussing paperwork with an attorney across a desk",
  },
  {
    id: "injury",
    title: "Personal Injury",
    summary: "Representation and legal guidance for people injured because of accidents or the conduct of others.",
    detail: "After an injury it can be hard to know what to do first. We help you understand your rights, gather the relevant information and evaluate the path ahead.",
    items: ["Automobile accident matters", "Injuries caused by others", "Evaluating your claim", "Guidance on next steps"],
    image: injury,
    alt: "Attorney explaining a document to a client",
  },
  {
    id: "business",
    title: "Business & Corporate Law",
    summary: "Legal services for businesses, nonprofit organizations, entrepreneurs and professionals.",
    detail: "Clear agreements and sound governance help prevent problems before they start. We support your organization with practical counsel as it forms, operates and grows.",
    items: ["Contract review and drafting", "Business agreements", "Organizational matters", "Governance", "General legal counseling"],
    image: business,
    alt: "Handshake across a desk with scales of justice and a laptop",
  },
  {
    id: "criminal",
    title: "Criminal Defense",
    summary: "Legal representation and counseling in criminal matters at the various stages of the criminal process.",
    detail: "Facing an accusation is stressful, and early advice matters. We help you understand the process and your rights, and stand with you as your matter proceeds.",
    items: ["Investigations", "Court proceedings", "Negotiations", "Hearings", "Other stages of the criminal process"],
    image: criminal,
    alt: "Handshake in a law office with scales of justice behind",
  },
  {
    id: "counseling",
    title: "Legal Counseling & Consultation",
    summary: "Individual consultations for clients who need help understanding their rights or deciding what to do next.",
    detail: "Not every question calls for full representation. A consultation gives you room to ask, review and decide whether broader legal help is necessary.",
    items: ["Understanding your rights", "Evaluating options", "Document review", "Determining next steps"],
    image: counseling,
    alt: "Attorney shaking hands with a client beside a gavel",
  },
];

export const faqs = [
  { q: "Where is the attorney licensed to practice?", a: "Jerica J. Barber, Esq. is licensed to practice law in New York and California, and is admitted to the United States District Court for the Northern District of California." },
  { q: "What kinds of matters do you handle?", a: "Immigration, family law, estate planning, traffic law, personal injury, business and corporate law, criminal defense, and individual legal consultations." },
  { q: "How do I schedule an appointment?", a: "Appointments must be scheduled in advance. Call (703) 594-9875, email Law@jericabarber.org or use the request form on this page." },
  { q: "When are appointments available?", a: "The office is available 24/7 by scheduled appointment. Please arrange a time before you plan to meet." },
  { q: "What if I only need advice or a document reviewed?", a: "You can book a legal consultation to understand your rights, evaluate options or review documents before deciding whether broader representation is necessary." },
  { q: "Does contacting the office make me a client?", a: "No. Sending a message or request does not create an attorney-client relationship. Please do not send confidential information until representation has been confirmed." },
];
