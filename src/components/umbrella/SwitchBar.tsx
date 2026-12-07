import Link from "next/link";

export default function SwitchBar({ current }: { current: "law" | "therapy" }) {
  const tab = "px-3 py-2 font-semibold transition";
  return (
    <div className="bg-[#1d1b1f] px-5 text-sm text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <Link href="/" className="py-2 hover:underline">
          &larr; Jerica Barber
        </Link>
        <nav aria-label="Switch practice" className="flex">
          <Link href="/law" aria-current={current === "law" ? "page" : undefined} className={`${tab} ${current === "law" ? "bg-crimson" : "text-white/70 hover:text-white"}`}>
            Law
          </Link>
          <Link href="/therapy" aria-current={current === "therapy" ? "page" : undefined} className={`${tab} ${current === "therapy" ? "bg-wine" : "text-white/70 hover:text-white"}`}>
            Therapy
          </Link>
        </nav>
      </div>
    </div>
  );
}
