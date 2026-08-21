import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { palette } from "./constants";

type Symbol = {
  glyph: string;
  left: number; // percent
  top: number; // percent
  size: number; // px
  speed: number; // px per frame drift, negative = up
  rotationSpeed: number; // deg per frame
};

const SYMBOLS: Symbol[] = [
  { glyph: "π", left: 10, top: 15, size: 90, speed: -0.15, rotationSpeed: 0.1 },
  { glyph: "∑", left: 78, top: 10, size: 70, speed: -0.1, rotationSpeed: -0.08 },
  { glyph: "√", left: 15, top: 78, size: 80, speed: -0.18, rotationSpeed: 0.06 },
  { glyph: "÷", left: 82, top: 70, size: 60, speed: -0.12, rotationSpeed: -0.1 },
  { glyph: "∞", left: 50, top: 88, size: 65, speed: -0.09, rotationSpeed: 0.12 },
  { glyph: "×", left: 60, top: 25, size: 50, speed: -0.2, rotationSpeed: -0.14 },
  { glyph: "ƒ(x)", left: 8, top: 45, size: 44, speed: -0.13, rotationSpeed: 0 },
  { glyph: "θ", left: 85, top: 42, size: 55, speed: -0.16, rotationSpeed: 0.09 },
];

export const MathBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${palette.bgTop} 0%, ${palette.bgBottom} 100%)`,
      }}
    >
      {/* Faint grid to reinforce the "academic notebook" feel */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${palette.blueLight}22 1px, transparent 1px), linear-gradient(90deg, ${palette.blueLight}22 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {SYMBOLS.map((s, i) => {
        const drift = interpolate(frame, [0, 360], [0, s.speed * 360]);
        const rotation = frame * s.rotationSpeed;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${s.left}%`,
              top: `${s.top}%`,
              fontSize: s.size,
              fontWeight: 700,
              color: palette.blueLight,
              opacity: 0.25,
              transform: `translateY(${drift}px) rotate(${rotation}deg)`,
            }}
          >
            {s.glyph}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
