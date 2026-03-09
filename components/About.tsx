"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedStat from "./ui/AnimatedStat";

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative bg-black py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content: Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left: Text */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs tracking-[0.3em] text-gold uppercase mb-4">
              Our Mission
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-8">
              Built with Purpose
            </h2>
            <div className="space-y-4 font-body text-white/70 leading-relaxed">
              <p>
                SYLO ENTERPRISE exists because we believe software should be
                more than functional — it should be thoughtful, polished, and
                built with genuine care for the people who use it.
              </p>
              <p>
                Every product we ship starts with a simple question: does this
                make someone&apos;s life genuinely better? We don&apos;t chase trends or
                build for vanity metrics. We build tools that solve real
                problems, designed with precision and delivered with purpose.
              </p>
              <p>
                From mobile apps to web platforms, our work reflects a
                commitment to craft — clean code, elegant interfaces, and
                experiences that feel effortless.
              </p>
            </div>
          </motion.div>

          {/* Right: Decorative Grid */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Decorative geometric pattern */}
              <div className="absolute inset-0 border border-border rounded-2xl" />
              <div className="absolute inset-4 border border-gold-dim/20 rounded-xl" />
              <div className="absolute inset-8 border border-gold-dim/10 rounded-lg" />
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #C9A84C 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              {/* Gold accent orb */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gold/10"
                style={{ filter: "blur(40px)" }}
              />
              {/* Center text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-6xl text-white/5">SE</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-border">
          <AnimatedStat value="2" label="Products" />
          <AnimatedStat value="iOS & Web" label="Platforms" />
          <AnimatedStat value="Nirvik Sharma" label="Built By" />
        </div>
      </div>
    </section>
  );
}
