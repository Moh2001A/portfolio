import { BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";
import { about, profile } from "@/lib/data";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const facts = [
  { label: "Role", value: profile.role, Icon: BriefcaseBusiness },
  {
    label: "Education",
    value: profile.major,
    detail: `${profile.educationStatus}, ${profile.university}`,
    Icon: GraduationCap,
  },
  { label: "Location", value: profile.location, Icon: MapPin },
];

export function About() {
  return (
    <section id="about" className="section">
      <SectionHeading
        title="About"
        highlight="Me"
        subtitle="From the user interface to the server."
      />

      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        <Reveal className="space-y-4">
          {about.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-7 text-muted">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="space-y-3">
            {facts.map(({ label, value, detail, Icon }) => (
              <div key={label} className="card flex items-center gap-4 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="text-sm font-bold">
                    {value}
                    {detail && (
                      <span className="block text-xs font-normal text-muted">
                        {detail}
                      </span>
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
