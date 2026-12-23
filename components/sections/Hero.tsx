import Image from "next/image";
import { ArrowUpRight, Download, GraduationCap, Mail, MapPin } from "lucide-react";
import { mailtoHref, profile } from "@/lib/data";
import { SocialLinks } from "../SocialLinks";
import { TypingText } from "../TypingText";
import { Reveal } from "../ui/Reveal";

const primaryButton =
  "inline-flex items-center gap-2 rounded-[10px] bg-accent px-6 py-3 text-sm font-extrabold text-black shadow-[0_8px_30px_-8px] shadow-accent/60 transition hover:-translate-y-0.5 hover:bg-accent-soft";

export function Hero() {
  return (
    <section
      id="home"
      className="grid scroll-mt-24 items-center gap-10 px-5 pb-10 pt-4 text-center md:grid-cols-[1.15fr_0.85fr] md:px-10 md:text-left"
    >
      <Reveal>
        <p className="text-base font-bold">{profile.greeting}</p>

        <h1 className="mt-3 mb-4 min-h-[108px] text-[34px] font-extrabold leading-[1.05] tracking-tight md:min-h-[160px] md:text-[50px]">
          I&apos;m <TypingText text={profile.name} />
        </h1>

        <p className="mb-3 text-lg font-bold md:text-xl">{profile.role}</p>

        <p className="mx-auto max-w-[460px] text-sm leading-7 text-muted md:mx-0">
          {profile.bio}
        </p>

        <SocialLinks className="my-5 justify-center md:justify-start" />

        <div className="flex flex-wrap justify-center gap-3 md:justify-start">
          {profile.cv ? (
            <a href={profile.cv} download className={primaryButton}>
              Download CV <Download size={17} />
            </a>
          ) : (
            <a href="#contact" className={primaryButton}>
              Contact Me <ArrowUpRight size={17} />
            </a>
          )}
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-accent px-5 py-[11px] text-sm font-bold text-accent transition hover:-translate-y-0.5 hover:bg-accent/10"
          >
            <Mail size={16} /> Email Me
          </a>
        </div>

        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-muted md:justify-start">
          <li className="flex items-center gap-1.5">
            <MapPin size={15} className="text-accent" /> {profile.location}
          </li>
          <li className="flex items-center gap-1.5">
            <GraduationCap size={16} className="text-accent" /> {profile.major}{" "}
            {profile.educationStatus}
          </li>
        </ul>
      </Reveal>

      <Reveal delay={0.15} className="flex justify-center md:justify-end">
        <div className="group relative">
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[32px] bg-accent/20 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
          />
          <div className="relative h-[340px] w-[280px] overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-b from-[#2f5f78] to-[#101c27] md:h-[400px] md:w-[320px]">
            {profile.image ? (
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 768px) 280px, 320px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <div
                aria-hidden
                className="grid size-full place-items-center bg-gradient-to-b from-card to-black text-[110px] font-extrabold tracking-tighter text-accent"
              >
                {profile.initials}
              </div>
            )}
          </div>
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold shadow-xl">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Open to work
          </div>
        </div>
      </Reveal>
    </section>
  );
}
