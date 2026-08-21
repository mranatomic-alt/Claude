import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  random,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';

const SYMBOLS = ['∑', '∫', 'π', '√', '∞', 'Δ', 'θ', '≈', 'ƒ(x)', 'e^x'];

const COLORS = {
  bg: '#0b1024',
  bgAlt: '#141b3d',
  accent: '#6ea8fe',
  accentSoft: '#9fc2ff',
  gold: '#f2c14e',
  white: '#f5f7ff',
};

const FloatingSymbols: React.FC<{ count: number }> = ({ count }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill>
      {new Array(count).fill(0).map((_, i) => {
        const symbol = SYMBOLS[i % SYMBOLS.length];
        const x = random(`x-${i}`) * width;
        const startY = height + random(`y-${i}`) * height;
        const speed = 0.6 + random(`speed-${i}`) * 0.9;
        const size = 28 + random(`size-${i}`) * 46;
        const drift = (random(`drift-${i}`) - 0.5) * 60;

        const y = startY - frame * speed;
        const wrappedY = ((y % (height + 200)) + (height + 200)) % (height + 200) - 200;

        const fadeIn = interpolate(frame, [0, 30], [0, 0.18], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const fadeOut = interpolate(
          frame,
          [durationInFrames - 40, durationInFrames],
          [0.18, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );
        const opacity = Math.min(fadeIn, fadeOut);

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x + Math.sin(frame / 40 + i) * drift,
              top: wrappedY,
              fontSize: size,
              color: COLORS.accentSoft,
              opacity,
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              userSelect: 'none',
            }}
          >
            {symbol}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const GridBackground: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage: `linear-gradient(${COLORS.bg}, ${COLORS.bgAlt})`,
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        opacity: 0.6,
      }}
    />
  </AbsoluteFill>
);

const IntroTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 120 },
  });

  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subtitleY = interpolate(frame, [20, 40], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          transform: `scale(${scale})`,
          textAlign: 'center',
          padding: '0 60px',
        }}
      >
        <div
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 700,
            fontSize: 96,
            color: COLORS.white,
            letterSpacing: 2,
            lineHeight: 1.05,
          }}
        >
          MATEMÁTICAS
        </div>
        <div
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 44,
            color: COLORS.gold,
            marginTop: 18,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
          }}
        >
          Academia Online
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TOPICS = ['Álgebra', 'Cálculo', 'Geometría', 'Estadística'];

const TopicRow: React.FC<{ index: number; label: string }> = ({ index, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = index * 10;
  const localFrame = Math.max(frame - delay, 0);

  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 140 },
  });

  const x = interpolate(progress, [0, 1], [-500, 0]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        transform: `translateX(${x}px)`,
        opacity,
        marginBottom: 34,
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: '50%',
          backgroundColor: COLORS.gold,
          flexShrink: 0,
        }}
      />
      <div
        style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: 56,
          color: COLORS.white,
        }}
      >
        {label}
      </div>
    </div>
  );
};

const TopicsList: React.FC = () => (
  <AbsoluteFill style={{ alignItems: 'flex-start', justifyContent: 'center', paddingLeft: 100 }}>
    <div
      style={{
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontSize: 34,
        color: COLORS.accent,
        textTransform: 'uppercase',
        letterSpacing: 4,
        marginBottom: 40,
      }}
    >
      Domina cada tema
    </div>
    {TOPICS.map((label, i) => (
      <TopicRow key={label} index={i} label={label} />
    ))}
  </AbsoluteFill>
);

const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 130 },
  });

  const pulse = 1 + Math.sin(frame / 6) * 0.03;

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          transform: `scale(${enter})`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 66,
            color: COLORS.white,
            marginBottom: 40,
            padding: '0 60px',
          }}
        >
          ¡Empieza hoy!
        </div>
        <div
          style={{
            transform: `scale(${pulse})`,
            backgroundColor: COLORS.gold,
            color: COLORS.bg,
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 700,
            fontSize: 40,
            padding: '26px 56px',
            borderRadius: 999,
            display: 'inline-block',
          }}
        >
          Inscríbete ahora
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end' }}>
      <div style={{ height: 8, width, backgroundColor: 'rgba(255,255,255,0.08)' }}>
        <div
          style={{
            height: '100%',
            width: progress * width,
            backgroundColor: COLORS.accent,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const PromoVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <GridBackground />
      <FloatingSymbols count={16} />

      <Sequence from={0} durationInFrames={100}>
        <IntroTitle />
      </Sequence>

      <Sequence from={90} durationInFrames={170}>
        <TopicsList />
      </Sequence>

      <Sequence from={250} durationInFrames={110}>
        <CallToAction />
      </Sequence>

      <ProgressBar />
    </AbsoluteFill>
  );
};
