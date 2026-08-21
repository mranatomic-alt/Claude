import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, palette } from "./constants";

export const CallToAction: React.FC<{
  ctaText: string;
  ctaSubtext: string;
}> = ({ ctaText, ctaSubtext }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const buttonIn = spring({ frame, fps, config: { damping: 12, mass: 0.6 } });
  const buttonScale = interpolate(buttonIn, [0, 1], [0.6, 1]);
  const buttonOpacity = interpolate(buttonIn, [0, 1], [0, 1]);

  // Gentle pulsing glow once the button has settled in.
  const pulse = Math.sin((frame - 20) / 8) * 0.04 + 1;

  const subtextIn = spring({ frame: frame - 18, fps, config: { damping: 200 } });
  const subtextOpacity = interpolate(subtextIn, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            padding: "36px 72px",
            borderRadius: 999,
            background: palette.blue,
            color: palette.white,
            fontSize: 56,
            fontWeight: 800,
            opacity: buttonOpacity,
            transform: `scale(${buttonScale * (frame > 20 ? pulse : 1)})`,
            boxShadow: `0 20px 60px ${palette.blue}55`,
          }}
        >
          {ctaText}
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 36,
            fontWeight: 500,
            color: palette.navy,
            opacity: subtextOpacity,
          }}
        >
          {ctaSubtext}
        </div>
      </div>
    </AbsoluteFill>
  );
};
