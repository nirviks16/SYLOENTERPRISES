"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import Button from "./ui/Button";

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="relative bg-black py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-[clamp(3rem,10vw,8rem)] text-white leading-none mb-6">
            Let&apos;s Build
            <br />
            Something.
          </h2>
          <p className="font-body text-muted text-lg sm:text-xl max-w-lg mx-auto">
            Have a question, partnership idea, or press inquiry? Reach out.
          </p>
        </motion.div>

        {/* Email CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-8"
        >
          <Button variant="primary" href="mailto:nirviks16@gmail.com">
            Get in Touch
          </Button>
          <p className="font-mono text-sm text-muted mt-4">
            nirviks16@gmail.com
          </p>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-6 mt-16"
        >
          <a
            href="https://github.com/nirviks16"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-gold transition-colors duration-300"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/nirvik-sharma/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-gold transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
