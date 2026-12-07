"use client";

import React from "react";
import Image from "next/image";
import { Linkedin, Github } from "lucide-react";
import { Fade, Rise } from "./motion";
import { CONTACT } from "@/lib/site";

const tags = ["PSM1 Certified", "React Native", "iOS", "Full-Stack"];

export default function Founder() {
  return (
    <section id="founder" data-sigil="side" className="relative overflow-hidden py-24 sm:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Fade className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-gold/40 bg-surface">
            <Image
              src="/nirvik-sharma.jpg"
              alt="Nirvik Sharma"
              fill
              sizes="(min-width: 1024px) 520px, 384px"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <p className="label absolute bottom-5 left-6 text-white/80">Founder &amp; CEO</p>
          </div>
          <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gold/10 blur-3xl" />
        </Fade>

        <div>
          <p className="label mb-5 text-gold">The person behind the products</p>
          <h2 className="font-display text-[17vw] leading-[0.86] text-white sm:text-8xl lg:text-9xl">
            <Rise>Nirvik</Rise>
            <Rise delay={0.08}>
              <span className="gold-text">Sharma</span>
            </Rise>
          </h2>
          <p className="label mt-6 text-white/50">Founder &amp; CEO, SYLO ENTERPRISE</p>

          <Fade className="mt-8 space-y-4 font-body text-lg italic leading-relaxed text-white/75">
            <p>
              A software engineer and app developer with a passion for building tools that genuinely matter. From AI
              receptionists to business platforms, every product is crafted with meticulous attention to design and user
              experience.
            </p>
            <p>
              When not writing code, you&apos;ll find him exploring new technologies, mentoring aspiring developers, and
              pushing the boundaries of what small teams can ship.
            </p>
          </Fade>

          <Fade className="mt-8 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-white/60 transition-colors duration-300 hover:border-gold/50 hover:text-gold"
              >
                {tag}
              </span>
            ))}
          </Fade>

          <div className="mt-8 flex items-center gap-2">
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-gold hover:text-gold" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-gold hover:text-gold" aria-label="GitHub">
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
