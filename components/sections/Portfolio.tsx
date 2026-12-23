"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";

export function Portfolio() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(updateEdges);
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 16 : 280;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="projects" className="section">
      <SectionHeading
        title="My"
        highlight="Projects"
        subtitle="Selected work."
      />

      <ul
        ref={trackRef}
        aria-label="Projects"
        className="work-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
      >
        {projects.map((project) => (
          <li
            key={project.title}
            className="card group shrink-0 basis-[82%] snap-start p-4 sm:basis-[280px] hover:border-accent/60"
          >
            {project.image && (
              <div className="relative mb-3.5 h-[150px] overflow-hidden rounded-[10px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 82vw, 280px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}
            <h3 className="mb-1.5 text-base font-bold">{project.title}</h3>
            <p className="text-[13px] leading-6 text-muted">{project.description}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-2.5 py-1 text-[11px] text-accent"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-4 text-[13px] font-bold">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent"
                >
                  <FaGithub size={15} /> Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-accent hover:underline"
                >
                  <ExternalLink size={15} /> Live demo
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div
        className={`mt-3 flex justify-center gap-2.5 ${edges.start && edges.end ? "hidden" : ""}`}
      >
        {([-1, 1] as const).map((dir) => {
          const disabled = dir === -1 ? edges.start : edges.end;
          return (
            <button
              key={dir}
              type="button"
              onClick={() => scrollByCard(dir)}
              disabled={disabled}
              aria-label={dir === -1 ? "Previous project" : "Next project"}
              className="grid size-[42px] place-items-center rounded-full border-[1.5px] border-accent text-accent transition hover:bg-accent hover:text-black disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-accent"
            >
              {dir === -1 ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          );
        })}
      </div>
    </section>
  );
}
