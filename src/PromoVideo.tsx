import { Sequence } from "remotion";
import { z } from "zod";
import { CallToAction } from "./PromoVideo/CallToAction";
import { Features } from "./PromoVideo/Features";
import { Intro } from "./PromoVideo/Intro";
import { MathBackground } from "./PromoVideo/MathBackground";
import { Stats } from "./PromoVideo/Stats";

export const promoVideoSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  featuresHeading: z.string(),
  statValue: z.number(),
  statSuffix: z.string(),
  statLabel: z.string(),
  ctaText: z.string(),
  ctaSubtext: z.string(),
});

// Segment lengths, in frames, at 24fps (15s total = 360 frames).
const INTRO_DURATION = 72; // 0s - 3s
const FEATURES_DURATION = 132; // 3s - 8.5s
const STATS_DURATION = 84; // 8.5s - 12s
const CTA_DURATION = 72; // 12s - 15s

export const PromoVideo: React.FC<z.infer<typeof promoVideoSchema>> = ({
  title,
  subtitle,
  featuresHeading,
  statValue,
  statSuffix,
  statLabel,
  ctaText,
  ctaSubtext,
}) => {
  return (
    <>
      <MathBackground />

      <Sequence durationInFrames={INTRO_DURATION}>
        <Intro title={title} subtitle={subtitle} durationInFrames={INTRO_DURATION} />
      </Sequence>

      <Sequence from={INTRO_DURATION} durationInFrames={FEATURES_DURATION}>
        <Features heading={featuresHeading} />
      </Sequence>

      <Sequence
        from={INTRO_DURATION + FEATURES_DURATION}
        durationInFrames={STATS_DURATION}
      >
        <Stats targetValue={statValue} suffix={statSuffix} label={statLabel} />
      </Sequence>

      <Sequence
        from={INTRO_DURATION + FEATURES_DURATION + STATS_DURATION}
        durationInFrames={CTA_DURATION}
      >
        <CallToAction ctaText={ctaText} ctaSubtext={ctaSubtext} />
      </Sequence>
    </>
  );
};
