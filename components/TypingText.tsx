"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  text: string;
  speed?: number;
  pause?: number;
};

/** Types `text` character by character, waits, then starts again. */
export function TypingText({ text, speed = 90, pause = 2500 }: TypingTextProps) {
  const [count, setCount] = useState(text.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let i = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      setCount(i);
      if (i < text.length) {
        i += 1;
        timer = setTimeout(tick, speed);
      } else {
        timer = setTimeout(() => {
          i = 0;
          tick();
        }, pause);
      }
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [text, speed, pause]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        translate="no"
        className="animate-caret border-r-4 border-accent pr-1 text-accent"
      >
        {text.slice(0, count)}
      </span>
    </>
  );
}
