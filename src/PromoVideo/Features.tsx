import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, palette } from "./constants";

const SUBJECTS = [
  { glyph: "∑", label: "Algebra" },
  { glyph: "△", label: "Geometry" },
  { glyph: "∫", label: "Calculus" },
  { glyph: "σ", label: "Statistics" },
];

const FeatureRow: React.FC<{
  glyph: string;
  label: string;
  delay: number;
}> = ({ glyph, label, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const translateX = interpolate(enter, [0, 1], [-60, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 28,
        opacity,
        transform: `translateX(${translateX}px)`,
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          borderRadius: 24,
          background: palette.blue,
          color: palette.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 44,
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {glyph}
      </div>
      <div style={{ fontSize: 52, fontWeight: 700, color: palette.navy }}>
        {label}
      </div>
    </div>
  );
};

export const Features: React.FC<{ heading: string }> = ({ heading }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingIn = spring({ frame, fps, config: { damping: 200 } });
  const headingOpacity = interpolate(headingIn, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      <div
        style={{
          fontSize: 44,
          fontWeight: 600,
          color: palette.blue,
          opacity: headingOpacity,
          marginBottom: 56,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        {heading}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        {SUBJECTS.map((s, i) => (
          <FeatureRow key={s.label} glyph={s.glyph} label={s.label} delay={14 + i * 16} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
