"use client";
import React from "react";

interface ZenelaitHoverLogoProps {
  sizeClass?: string;
  hoverSizeClass?: string;
  className?: string;
  alt?: string;
}

export default function ZenelaitHoverLogo({
  sizeClass = "h-10 w-14",
  hoverSizeClass = "group-hover/brand:w-[240px] group-hover/brand:h-[54px] hover:w-[240px] hover:h-[54px]",
  className = "",
  alt = "Zenelait InfoTech logo",
}: ZenelaitHoverLogoProps) {
  return (
    <span
      className={`group relative inline-flex items-center justify-center overflow-hidden shrink-0 rounded-none hover:rounded-xl group-hover/brand:rounded-xl transition-all duration-500 ease-in-out ${sizeClass} ${hoverSizeClass} ${className}`}
    >
      <img
        src="/logo.jpeg"
        alt={alt}
        className="h-full w-full object-contain bg-white/95 p-0.5 opacity-100 scale-100 transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover/brand:opacity-0 group-hover:scale-95 group-hover/brand:scale-95"
      />
      <img
        src="/zenelait-logo.png"
        alt="Zenelait logo"
        className="absolute inset-0 h-full w-full object-contain bg-white rounded-xl px-2.5 py-1 opacity-0 scale-95 transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover/brand:opacity-100 group-hover:scale-100 group-hover/brand:scale-100"
      />
    </span>
  );
}
