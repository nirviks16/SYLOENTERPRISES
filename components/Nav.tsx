"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { goTo } from "./motion";
import { CONTACT } from "@/lib/site";

const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Founder", href: "#founder" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    goTo(href);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 ${
            scrolled || menuOpen ? "glass-blur" : "border border-transparent"
          }`}
        >
          <a href="#hero" onClick={(e) => handleNavClick(e, "#hero")} className="font-display text-2xl tracking-wider">
            <span className="text-white">SYLO</span>
            <span className="text-gold">ENTERPRISE</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="group relative font-mono text-xs uppercase tracking-[0.15em] text-white/60 transition-colors duration-300 hover:text-gold"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="btn btn-gold !min-h-[42px] !px-5 !py-2.5">
              Get in touch
            </a>
          </div>

          <button
            className="flex h-11 w-11 items-center justify-center text-white md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-black/95 px-8 md:hidden"
            role="dialog"
            aria-modal="true"
          >
            {[...navLinks, { label: "Contact", href: "#contact" }].map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.45, delay: 0.05 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-6xl text-white transition-colors duration-300 hover:text-gold"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href={`mailto:${CONTACT.email}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 font-mono text-sm text-gold"
            >
              {CONTACT.email}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
