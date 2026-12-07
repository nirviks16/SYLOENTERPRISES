"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { EASE_OUT, Magnetic, goTo } from "./motion";
import { MARQUEE } from "@/lib/site";

const LINES = [
  { text: "SYLO", className: "text-white" },
  { text: "ENTERPRISE", className: "gold-text" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE_OUT },
  });

  return (
    <section id="hero" data-sigil="hero" className="relative flex min-h-svh flex-col">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-16 pt-[44svh] sm:px-8 md:justify-center md:pb-24 md:pt-32">
        <motion.p {...fade(0.05)} className="glass mb-6 inline-flex w-fit items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 font-mono text-[11px] uppercase tracking-[0.25em] text-white/80">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-gold" />
          </span>
          Building the future of software
        </motion.p>

        <h1 className="font-display leading-[0.86] tracking-wide">
          {LINES.map((line, li) => (
            <span key={line.text} className="block overflow-hidden">
              <motion.span
                className={`block text-[22vw] md:text-[13vw] xl:text-[188px] ${line.className}`}
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.1 + li * 0.08, ease: EASE_OUT }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p {...fade(0.45)} className="mt-6 max-w-md font-body text-xl italic text-white/70 sm:text-2xl">
          Crafting products that matter, for people who demand more.
        </motion.p>

        <motion.div {...fade(0.6)} className="mt-9 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href="#products" onClick={(e) => (e.preventDefault(), goTo("#products"))} className="btn btn-gold">
              Explore products
            </a>
          </Magnetic>
          <a href="#work" onClick={(e) => (e.preventDefault(), goTo("#work"))} className="btn btn-ghost">
            See our work <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden border-y border-white/[0.06] bg-black/70 py-5">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {[...MARQUEE, ...MARQUEE].map((m, i) => (
                <span key={i} className="flex items-center font-display text-3xl tracking-wider text-white/80 sm:text-4xl">
                  <span className="px-6">{m}</span>
                  <span className="text-lg text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
