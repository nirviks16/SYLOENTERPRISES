"use client";

import React from "react";

interface ButtonProps {
  variant?: "primary" | "ghost";
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  variant = "primary",
  children,
  href,
  onClick,
  className = "",
}: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center font-mono text-xs sm:text-sm tracking-[0.2em] uppercase min-h-[44px] px-6 py-3 rounded-sm overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black";

  const variants = {
    primary:
      "bg-gold text-black hover:bg-gold/90 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]",
    ghost:
      "border border-gold text-gold hover:bg-gold hover:text-black",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  const shimmer = (
    <span
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none"
      aria-hidden="true"
    />
  );

  if (href) {
    return (
      <a href={href} className={`group ${classes}`} onClick={onClick}>
        {shimmer}
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  return (
    <button className={`group ${classes}`} onClick={onClick}>
      {shimmer}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
