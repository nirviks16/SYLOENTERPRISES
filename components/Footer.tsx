import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-gold-dim/30 bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left items-center">
          {/* Left: Copyright */}
          <p className="font-mono text-xs text-muted">
            SYLO ENTERPRISE &copy; {new Date().getFullYear()} &mdash; Nirvik
            Sharma
          </p>

          {/* Center: Product Links */}
          <div className="flex items-center justify-center gap-4">
            <a
              href="#"
              className="font-mono text-xs text-muted hover:text-gold transition-colors duration-300"
            >
              Fruitful
            </a>
            <span className="text-border">&middot;</span>
            <a
              href="#"
              className="font-mono text-xs text-muted hover:text-gold transition-colors duration-300"
            >
              StudioSync
            </a>
          </div>

          {/* Right: Legal Links */}
          <div className="flex items-center justify-center md:justify-end gap-4">
            <a
              href="#"
              className="font-mono text-xs text-muted hover:text-gold transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <span className="text-border">&middot;</span>
            <a
              href="#"
              className="font-mono text-xs text-muted hover:text-gold transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
