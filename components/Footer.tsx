import React from "react";
import { PRODUCTS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-black/80 py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-5 text-center sm:px-8 md:grid-cols-3 md:text-left">
        <p className="font-mono text-xs text-muted">
          SYLO ENTERPRISE &copy; {new Date().getFullYear()} &mdash; Nirvik Sharma
        </p>

        <div className="flex items-center justify-center gap-4">
          {PRODUCTS.map((p, i) => (
            <React.Fragment key={p.name}>
              {i > 0 && <span className="text-white/20">&middot;</span>}
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-muted transition-colors duration-300 hover:text-gold">
                {p.name}
              </a>
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 md:justify-end">
          <a href="#" className="font-mono text-xs text-muted transition-colors duration-300 hover:text-gold">
            Privacy Policy
          </a>
          <span className="text-white/20">&middot;</span>
          <a href="#" className="font-mono text-xs text-muted transition-colors duration-300 hover:text-gold">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
