import React from "react";

interface SaigonFilmLogoProps {
  height?: number;
  withBadge?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function SaigonFilmLogo({
  height = 40,
  withBadge = false,
  className,
  style,
}: SaigonFilmLogoProps) {
  const titleSize = Math.round(height * 0.43 * 10) / 10;
  const subSize = Math.round(height * 0.195 * 10) / 10;
  const regSize = Math.max(8, Math.round(height * 0.21 * 10) / 10);
  const gap = Math.max(6, Math.round(height * 0.2));

  const content = (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap,
        lineHeight: 1,
        userSelect: "none",
        ...style,
      }}
      aria-label="SAI GON FILM PRODUCTIONS"
    >
      <img
        src="/assets/saigonfilm_emblem.webp"
        alt="SAI GON FILM"
        style={{
          height,
          width: "auto",
          display: "block",
          flexShrink: 0,
          imageRendering: "auto",
        }}
      />
      <span
        style={{
          display: "inline-flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "stretch",
          color: "#0B0D10",
          fontFamily:
            "-apple-system, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif",
          textRendering: "geometricPrecision",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "flex-start",
            gap: Math.max(2, Math.round(height * 0.05)),
          }}
        >
          <span
            style={{
              fontSize: titleSize,
              fontWeight: 800,
              letterSpacing: "0.02em",
              lineHeight: 1.02,
              color: "#0B0D10",
              whiteSpace: "nowrap",
            }}
          >
            SAI GON FILM
          </span>
          <span
            style={{
              fontSize: regSize,
              fontWeight: 600,
              lineHeight: 0.9,
              marginTop: -Math.round(height * 0.07),
              color: "#111317",
            }}
          >
            &reg;
          </span>
        </span>
        <span
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: subSize,
            fontWeight: 600,
            lineHeight: 1.15,
            marginTop: Math.max(2, Math.round(height * 0.07)),
            paddingRight: Math.round(regSize * 1.15),
            color: "#1B1F26",
            textTransform: "uppercase",
          }}
        >
          {"PRODUCTIONS".split("").map((ch, i) => (
            <span key={i}>{ch}</span>
          ))}
        </span>
      </span>
    </span>
  );

  if (!withBadge) return content;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(255, 255, 255, 0.92)",
        border: "1px solid rgba(255, 255, 255, 0.85)",
        padding: `${Math.max(5, Math.round(height * 0.14))}px ${Math.max(
          11,
          Math.round(height * 0.32)
        )}px`,
        borderRadius: Math.max(6, Math.round(height * 0.16)),
        boxShadow: "0 4px 14px rgba(0, 0, 0, 0.24)",
        flexShrink: 0,
      }}
    >
      {content}
    </span>
  );
}
