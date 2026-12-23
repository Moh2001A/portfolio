import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  title: string;
  highlight: string;
  subtitle: string;
};

export function SectionHeading({ title, highlight, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-8">
      <h2 className="text-3xl font-extrabold tracking-tight md:text-[34px]">
        {title} <span className="text-accent">{highlight}</span>
      </h2>
      <p className="mt-2 text-sm text-muted">{subtitle}</p>
    </Reveal>
  );
}
