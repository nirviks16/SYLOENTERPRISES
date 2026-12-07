"use client";

import React from "react";
import { Fade, ScrollWords } from "./motion";
import AnimatedStat from "./ui/AnimatedStat";

export default function About() {
  return (
    <section id="about" data-sigil="low" className="relative py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="label mb-8 text-gold">Our mission</p>
        <ScrollWords
          text="Software should be more than functional. It should be thoughtful, polished, and built with genuine care for the people who use it."
          accent="Built with purpose."
          className="max-w-5xl font-display text-[11vw] leading-[0.95] text-white sm:text-7xl lg:text-8xl"
        />

        <Fade className="mt-14 grid gap-8 font-body text-lg leading-relaxed text-white/70 sm:mt-20 md:grid-cols-2 md:gap-16">
          <p>
            Every product we ship starts with a simple question: does this make someone&apos;s life genuinely better? We
            don&apos;t chase trends or build for vanity metrics. We build tools that solve real problems, designed with
            precision and delivered with purpose.
          </p>
          <p>
            From booking platforms to AI receptionists, our work reflects a commitment to craft: clean code, elegant
            interfaces, and experiences that feel effortless.
          </p>
        </Fade>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.06] pt-12 sm:mt-24 sm:grid-cols-3 sm:gap-8">
          <AnimatedStat value="2" label="Products" />
          <AnimatedStat value="Web" label="Platforms" />
          <AnimatedStat value="Nirvik Sharma" label="Built By" />
        </div>
      </div>
    </section>
  );
}
