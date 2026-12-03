
"use client";

import React from "react";
import Link from "next/link";

type SpiceButtonProps = {
  children: React.ReactNode;
  variant?: "dark" | "light";
  size?: "default" | "compact";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
};

export default function SpiceButton({
  children,
  variant = "dark",
  size = "default",
  href,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}: SpiceButtonProps) {
  const isDark = variant === "dark";
  const isCompact = size === "compact";

  const frame = isDark ? "#ffffff" : "#080808";
  const surface = isDark ? "#050505" : "#ffffff";
  const text = isDark ? "#ffffff" : "#080808";

  const classes = `
    group relative isolate inline-flex
    ${isCompact ? "min-h-0 min-w-0 px-6 py-3" : "min-h-[55px] min-w-[160px] px-6 py-2"}
    items-center justify-center
    overflow-visible
    font-black italic uppercase
    tracking-tight
    transition-all duration-200
    hover:-translate-y-1
    active:translate-y-0 active:scale-[0.98]
    disabled:cursor-not-allowed disabled:opacity-40
    focus-visible:outline focus-visible:outline-2
    focus-visible:outline-yellow-400
    ${className}
  `;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          backgroundColor: frame,
          clipPath: "polygon(8% 3%, 100% 0%, 88% 100%, 0% 100%)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-[4px] -z-10"
        style={{
          backgroundColor: surface,
          clipPath: "polygon(8% 3%, 98.5% 0%, 86.5% 100%, 0% 100%)",
        }}
      />
      <span
        className={`relative z-10 whitespace-nowrap leading-none ${
          isCompact ? "text-sm" : "text-[16px] sm:text-[18px]"
        }`}
        style={{
          fontFamily: '"Transadina", sans-serif',
          fontWeight: 900,
          fontStyle: "italic",
        }}
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        style={{ color: text }}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      style={{ color: text }}
    >
      {content}
    </button>
  );
}
