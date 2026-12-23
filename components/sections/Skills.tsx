import { Code2, MonitorSmartphone, Server } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { skillGroups, type SkillName } from "@/lib/data";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const groupIcons = {
  Languages: Code2,
  Frontend: MonitorSmartphone,
  Backend: Server,
};

const skillIcons: Record<SkillName, { Icon: IconType; color: string }> = {
  TypeScript: { Icon: SiTypescript, color: "#3b8ce2" },
  JavaScript: { Icon: SiJavascript, color: "#f7df1e" },
  PHP: { Icon: SiPhp, color: "#8f94d6" },
  "React.js": { Icon: SiReact, color: "#61dafb" },
  "Next.js": { Icon: SiNextdotjs, color: "#ffffff" },
  HTML5: { Icon: SiHtml5, color: "#f0653a" },
  CSS3: { Icon: SiCss, color: "#a06fe0" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38bdf8" },
  Bootstrap: { Icon: SiBootstrap, color: "#9a6ae8" },
  "Node.js": { Icon: SiNodedotjs, color: "#6cc24a" },
  Laravel: { Icon: SiLaravel, color: "#ff4b3e" },
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        title="My"
        highlight="Skills"
        subtitle="Technologies I use to build for the web."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {skillGroups.map((group, i) => {
          const GroupIcon = groupIcons[group.title];
          const wide = group.title === "Frontend";
          return (
            <Reveal
              key={group.title}
              delay={i * 0.08}
              className={wide ? "md:col-span-2" : ""}
            >
              <article className="card h-full hover:border-accent/60">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <GroupIcon size={20} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold">{group.title}</h3>
                    <p className="text-xs text-muted">{group.description}</p>
                  </div>
                </div>

                <ul className={`mt-5 grid gap-2.5 ${wide ? "sm:grid-cols-2" : ""}`}>
                  {group.skills.map((skill) => {
                    const { Icon, color } = skillIcons[skill];
                    return (
                      <li
                        key={skill}
                        className="flex items-center gap-3 rounded-[10px] border border-line bg-surface/60 px-3.5 py-3 text-sm font-semibold"
                      >
                        <Icon size={20} color={color} aria-hidden />
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
