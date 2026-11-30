import React from "react";

interface StampBadgeProps {
  ringText?: string;
  centerTop?: string;
  centerBottom?: string;
  variant?: "mustard" | "blue" | "red" | "paper";
  size?: "sm" | "md" | "lg";
  spin?: boolean;
  className?: string;
}

const VARIANT_STYLES = {
  mustard: {
    bg: "#F5B800",
    border: "#0047AB",
    text: "#0047AB",
    centerBg: "#FFFFFF",
  },
  blue: {
    bg: "#0047AB",
    border: "#FFFFFF",
    text: "#FFFFFF",
    centerBg: "#F5B800",
  },
  red: {
    bg: "#D92B2B",
    border: "#FFFFFF",
    text: "#FFFFFF",
    centerBg: "#F8F7F3",
  },
  paper: {
    bg: "#F8F7F3",
    border: "#0047AB",
    text: "#0047AB",
    centerBg: "#F5B800",
  },
};

const SIZE_MAP = {
  sm: 96,
  md: 128,
  lg: 152,
};

export function StampBadge({
  ringText = "MAKING BURGERS LIKE OLD TIMES! • THE ORIGINAL • ",
  centerTop = "SINCE",
  centerBottom = "SP",
  variant = "mustard",
  size = "md",
  spin = false,
  className = "",
}: StampBadgeProps) {
  const palette = VARIANT_STYLES[variant];
  const px = SIZE_MAP[size];
  const id = React.useId().replace(/:/g, "");

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full select-none transition-transform duration-300 hover:rotate-12 hover:scale-105 ${className}`}
      style={{
        width: px,
        height: px,
        backgroundColor: palette.bg,
        border: `2px solid ${palette.border}`,
        boxShadow: "3px 3px 0px #0047AB",
      }}
      aria-label={`${ringText} ${centerTop} ${centerBottom}`}
    >
      <svg
        viewBox="0 0 120 120"
        className={`w-full h-full ${spin ? "animate-spin-slow" : ""}`}
      >
        <defs>
          <path
            id={`circlePath-${id}`}
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>

        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={palette.border}
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />

        <text
          fill={palette.text}
          fontSize="8.3"
          fontWeight="800"
          letterSpacing="1.3"
          fontFamily="var(--font-plus-jakarta), sans-serif"
        >
          <textPath href={`#circlePath-${id}`} startOffset="0%">
            {ringText}
          </textPath>
        </text>
      </svg>

      <div
        className="absolute flex flex-col items-center justify-center rounded-full text-center"
        style={{
          width: px * 0.48,
          height: px * 0.48,
          backgroundColor: palette.centerBg,
          border: "2px solid #0047AB",
          color: "#0047AB",
        }}
      >
        <span className="text-[9px] font-extrabold uppercase tracking-widest leading-none">
          {centerTop}
        </span>
        <span className="font-display text-sm sm:text-base font-black leading-tight mt-0.5">
          {centerBottom}
        </span>
      </div>
    </div>
  );
}
