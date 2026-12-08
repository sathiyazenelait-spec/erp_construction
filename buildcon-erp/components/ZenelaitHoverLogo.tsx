"use client";
import React from "react";

interface ZenelaitHoverLogoProps {
  sizeClass?: string;
  hoverSizeClass?: string;
  className?: string;
  alt?: string;
}

export default function ZenelaitHoverLogo({
  sizeClass = "h-10 w-10",
  hoverSizeClass = "group-hover/brand:w-[200px] group-hover/brand:h-[50px] hover:w-[200px] hover:h-[50px]",
  className = "",
  alt = "Zenelait Infotech logo",
}: ZenelaitHoverLogoProps) {
  return (
    <span
      className={`group relative inline-flex items-center justify-center overflow-hidden shrink-0 rounded-none transition-all duration-300 ease-out ${sizeClass} ${hoverSizeClass} ${className}`}
    >
      <img
        src="/logo.jpeg"
        alt={alt}
        className="h-full w-full object-cover transition-all duration-300 group-hover:opacity-0 group-hover/brand:opacity-0"
      />
      <img
        src="/zenelait-logo.png"
        alt="Zenelait logo"
        className="absolute inset-0 h-full w-full object-contain bg-white px-2 py-0.5 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover/brand:opacity-100"
      />
    </span>
  );
}
