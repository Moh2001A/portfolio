import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { mailtoHref, profile, telHref, whatsappHref } from "@/lib/data";

const items = [
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "Email", href: mailtoHref, Icon: Mail },
  { label: "WhatsApp", href: whatsappHref(), Icon: FaWhatsapp },
  { label: "Phone", href: telHref, Icon: Phone },
].filter((item) => item.href);

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2.5 ${className}`}>
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            title={label}
            aria-label={label}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="grid size-9 place-items-center rounded-full bg-chip text-white transition duration-200 hover:-translate-y-1 hover:bg-accent hover:text-black"
          >
            <Icon size={17} />
          </a>
        </li>
      ))}
    </ul>
  );
}
