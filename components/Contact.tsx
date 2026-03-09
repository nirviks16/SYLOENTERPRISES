"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import Button from "./ui/Button";

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
          className="text-center mb-16"
        >
          <a
            href="mailto:nirviks16@gmail.com"
            className="font-mono text-lg sm:text-xl text-gold hover:text-white transition-colors duration-300 underline underline-offset-4 decoration-gold-dim hover:decoration-gold"
          >
            nirviks16@gmail.com
          </a>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          action="https://formspree.io/f/placeholder"
          method="POST"
          className="max-w-xl mx-auto space-y-6"
        >
          <div>
            <label
              htmlFor="name"
              className="block font-mono text-xs tracking-[0.15em] uppercase text-muted mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-surface border border-border rounded-sm px-4 py-3 font-mono text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors duration-300"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block font-mono text-xs tracking-[0.15em] uppercase text-muted mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-surface border border-border rounded-sm px-4 py-3 font-mono text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors duration-300"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block font-mono text-xs tracking-[0.15em] uppercase text-muted mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full bg-surface border border-border rounded-sm px-4 py-3 font-mono text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors duration-300 resize-none"
              placeholder="Tell us about your project or inquiry..."
            />
          </div>
          <div className="text-center pt-2">
            <Button variant="primary">Send Message</Button>
          </div>
        </motion.form>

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
