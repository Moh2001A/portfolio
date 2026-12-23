import { profile } from "@/lib/data";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 border-t border-line px-5 py-6 text-xs text-[#666] md:flex-row md:px-10">
      <p translate="no">
        © 2026 {profile.name}
      </p>
      <SocialLinks />
    </footer>
  );
}
