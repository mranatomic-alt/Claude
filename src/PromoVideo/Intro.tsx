import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, palette } from "./constants";

export const Intro: React.FC<{
  title: string;
  subtitle: string;
  durationInFrames: number;
}> = ({ title, subtitle, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 200 } });
  const titleScale = interpolate(titleIn, [0, 1], [0.85, 1]);
  const titleOpacity = interpolate(titleIn, [0, 1], [0, 1]);

  const subtitleIn = spring({
    frame: frame - 12,
    fps,
    config: { damping: 200 },
  });
  const subtitleOpacity = interpolate(subtitleIn, [0, 1], [0, 1]);
  const subtitleTranslate = interpolate(subtitleIn, [0, 1], [16, 0]);

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "0 80px",
          fontFamily,
        }}
      >
        <div
          style={{
            fontSize: 90,
            fontWeight: 800,
            color: palette.navy,
            lineHeight: 1.05,
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 40,
            fontWeight: 500,
            color: palette.blue,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleTranslate}px)`,
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};
