import { Mail, MapPin, Phone } from "lucide-react";
import type { ComponentType } from "react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { mailtoHref, profile, telHref, whatsappHref } from "@/lib/data";
import { ContactForm } from "../ContactForm";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type Channel = {
  label: string;
  value: string;
  href: string;
  Icon: ComponentType<{ size?: number }>;
  iconClass?: string;
};

const channels: Channel[] = [
  { label: "Email", value: profile.email, href: mailtoHref, Icon: Mail },
  {
    label: "LinkedIn",
    value: profile.shortName,
    href: profile.linkedin,
    Icon: FaLinkedinIn,
    iconClass: "bg-chip text-accent group-hover:bg-[#0A66C2] group-hover:text-white",
  },
  {
    label: "GitHub",
    value: profile.github.replace("https://", ""),
    href: profile.github,
    Icon: FaGithub,
  },
  {
    label: "WhatsApp",
    value: profile.phone,
    href: whatsappHref("Hi Mohammed, I saw your portfolio and would like to talk."),
    Icon: FaWhatsapp,
    iconClass: "bg-chip text-accent group-hover:bg-[#25D366] group-hover:text-white",
  },
  { label: "Phone", value: profile.phone, href: telHref, Icon: Phone },
  {
    label: "Location",
    value: profile.location,
    href: "https://maps.google.com/?q=Gaza,Palestine",
    Icon: MapPin,
  },
].filter((channel) => channel.href);

export function Contact() {
  return (
    <section id="contact" className="section">
      <SectionHeading
        title="Contact"
        highlight="Me"
        subtitle="Have a role or a project in mind? I'd be glad to hear from you."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {channels.map(({ label, value, href, Icon, iconClass }, i) => {
          const external = href.startsWith("http");
          return (
            <Reveal key={label} delay={i * 0.05} className="h-full">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card group flex h-full items-center gap-3 p-4 hover:-translate-y-1 hover:border-accent/60"
                >
                  <span
                    className={`grid size-[42px] shrink-0 place-items-center rounded-full transition-colors ${iconClass ?? "bg-chip text-accent group-hover:bg-accent group-hover:text-black"}`}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <b className="block text-sm">{label}</b>
                    <span className="mt-0.5 block text-xs break-all text-muted" translate="no">
                      {value}
                    </span>
                  </span>
                </a>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-8">
        <ContactForm />
      </Reveal>
    </section>
  );
}
