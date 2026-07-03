import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  intro,
  light = false,
}: {
  kicker: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <p className="heading-kicker mb-3">{kicker}</p>
      <h2
        className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-navy-800"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-navy-100" : "text-navy-900/70"}`}>
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
