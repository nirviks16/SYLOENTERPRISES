"use client";

import React from "react";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Fade, Magnetic, Rise } from "./motion";
import { CONTACT } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" data-sigil="close" className="relative flex min-h-[90svh] items-center py-24 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-5 text-center sm:px-8">
        <h2 className="font-display text-[20vw] leading-[0.84] text-white sm:text-[11rem] lg:text-[13rem]">
          <Rise>Let&apos;s build</Rise>
          <Rise delay={0.08}>
            <span className="gold-text">something.</span>
          </Rise>
        </h2>
        <Fade delay={0.15}>
          <p className="mx-auto mt-8 max-w-lg font-body text-xl text-white/70">
            Have a question, partnership idea, or press inquiry? Reach out.
          </p>
          <div className="mt-10 flex justify-center">
            <Magnetic>
              <a href={`mailto:${CONTACT.email}`} className="btn btn-gold !px-8 !py-5 !text-sm">
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
          <p className="mt-5 font-mono text-sm text-white/50">{CONTACT.email}</p>
          <div className="mt-12 flex items-center justify-center gap-3">
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-gold hover:text-gold" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-gold hover:text-gold" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>
        </Fade>
      </div>
    </section>
  );
}
