import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, palette } from "./constants";

export const Stats: React.FC<{
  targetValue: number;
  suffix: string;
  label: string;
}> = ({ targetValue, suffix, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scaleIn = spring({ frame, fps, config: { damping: 200 } });
  const scale = interpolate(scaleIn, [0, 1], [0.7, 1]);
  const opacity = interpolate(scaleIn, [0, 1], [0, 1]);

  const count = Math.round(
    interpolate(frame, [10, 55], [0, targetValue], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const labelIn = spring({ frame: frame - 45, fps, config: { damping: 200 } });
  const labelOpacity = interpolate(labelIn, [0, 1], [0, 1]);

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
          textAlign: "center",
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <div style={{ fontSize: 160, fontWeight: 800, color: palette.blue }}>
          {count.toLocaleString()}
          {suffix}
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 600,
            color: palette.navy,
            marginTop: 12,
            opacity: labelOpacity,
          }}
        >
          {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};
