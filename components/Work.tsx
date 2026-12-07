"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Fade, Rise, spot } from "./motion";
import BrowserShot from "./ui/BrowserShot";
import { WORK } from "@/lib/site";

export default function Work() {
  return (
    <section id="work" data-sigil="top" className="relative py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="label mb-5 text-gold">Selected work</p>
        <h2 className="font-display text-[17vw] leading-[0.86] text-white sm:text-8xl lg:text-9xl">
          <Rise>Sites we&apos;ve</Rise>
          <Rise delay={0.08}>
            <span className="gold-text">built.</span>
          </Rise>
        </h2>

        <div className="mt-14 grid gap-6 sm:mt-20">
          {WORK.map((w, i) => (
            <Fade key={w.url}>
              <a
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={spot}
                className="spot glass group grid items-center gap-2 rounded-[28px] p-3 sm:p-4 md:grid-cols-[1.35fr_1fr] md:gap-6"
              >
                <div className={i % 2 ? "md:order-2" : ""}>
                  <BrowserShot src={w.image} alt={`${w.name} website`} domain={w.domain} sizes="(min-width: 768px) 700px, 100vw" />
                </div>
                <div className="flex flex-col p-4 sm:p-6 md:p-8">
                  <p className="label text-white/50">
                    <span className="text-gold">{w.by}</span> · {w.place}
                  </p>
                  <h3 className="mt-4 font-display text-4xl leading-none text-white sm:text-5xl lg:text-6xl">{w.name}</h3>
                  <p className="mt-4 font-body text-lg leading-relaxed text-white/70">{w.body}</p>
                  <span className="btn btn-ghost mt-8 self-start">
                    Visit the site <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
