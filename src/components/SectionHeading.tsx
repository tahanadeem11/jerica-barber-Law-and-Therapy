type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
};

export default function SectionHeading({ eyebrow, title, intro, light }: Props) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`font-script text-4xl ${light ? "text-rose" : "text-crimson"}`}>{eyebrow}</p>
      <h2 className="mt-1 font-serif text-3xl leading-tight md:text-[2.6rem]">{title}</h2>
      <span className={`mx-auto mt-5 block h-0.5 w-16 ${light ? "bg-rose" : "bg-crimson"}`} />
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/75" : "text-ink/70"}`}>{intro}</p>}
    </div>
  );
}
