"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Linkedin, Github } from "lucide-react";

const tags = ["PSM1 Certified", "React Native", "iOS", "Full-Stack"];

export default function Founder() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="founder" className="relative bg-dark py-24 sm:py-32 overflow-hidden">
      {/* Decorative large background name */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-display text-[clamp(3rem,12vw,10rem)] text-white/[0.03] whitespace-nowrap">
          NIRVIK SHARMA
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo / Placeholder */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-start order-1 lg:order-none"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* Circular photo placeholder with gold border */}
              <div className="w-full h-full rounded-full border-2 border-gold overflow-hidden bg-surface flex items-center justify-center">
                {/* Geometric placeholder */}
                <div className="relative w-full h-full">
                  <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, #C9A84C 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-7xl sm:text-8xl text-gold/20">
                      NS
                    </span>
                  </div>
                </div>
              </div>
              {/* Glow behind photo */}
              <div
                className="absolute -inset-4 rounded-full bg-gold/5 -z-10"
                style={{ filter: "blur(30px)" }}
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs tracking-[0.3em] text-gold uppercase mb-4">
              The Person Behind the Products
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white mb-3">
              Nirvik Sharma
            </h2>
            <p className="font-mono text-sm text-gold tracking-[0.15em] uppercase mb-8">
              Founder & CEO, SYLO ENTERPRISE
            </p>

            <div className="space-y-4 font-body text-white/70 leading-relaxed italic mb-8">
              <p>
                A software engineer and app developer with a passion for building
                tools that genuinely matter. From habit trackers to business
                platforms, every product is crafted with meticulous attention to
                design and user experience.
              </p>
              <p>
                When not writing code, you&apos;ll find him exploring new technologies,
                mentoring aspiring developers, and pushing the boundaries of what
                small teams can ship.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mb-8">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs border border-border text-muted px-3 py-1.5 rounded-full hover:border-gold-dim hover:text-gold transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/nirvik-sharma/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-gold transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/nirviks16"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-gold transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
