"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile, whatsappHref } from "@/lib/data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(whatsappHref(`${name.trim()}: ${message.trim()}`), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-[10px] border border-line bg-card px-3.5 py-3 text-sm text-white placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <form onSubmit={onSubmit} className="max-w-[500px] space-y-2.5">
      <label className="sr-only" htmlFor="name">
        Your Name / Company
      </label>
      <input
        id="name"
        name="name"
        required
        autoComplete="name"
        placeholder="Your Name / Company"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={field}
      />
      <label className="sr-only" htmlFor="message">
        Your Message
      </label>
      <textarea
        id="message"
        name="message"
        required
        rows={3}
        placeholder="Your Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className={`${field} resize-none`}
      />
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-accent px-6 py-3 text-sm font-extrabold text-black transition hover:-translate-y-0.5 hover:bg-accent-soft"
      >
        Send Message on WhatsApp <Send size={16} />
      </button>
      <a
        href={`mailto:${profile.email}`}
        className="block pt-3 text-center text-sm font-bold break-all text-accent hover:underline"
      >
        Or Send Me an Email → {profile.email}
      </a>
    </form>
  );
}
