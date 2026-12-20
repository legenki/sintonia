import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {colors, sans} from './theme';

/** Dark backdrop with a slowly drifting glow in the scene's accent color. */
export const Backdrop: React.FC<{accent: string; children?: React.ReactNode}> = ({accent, children}) => {
  const frame = useCurrentFrame();
  const x = 50 + Math.sin(frame / 70) * 12;
  const y = 42 + Math.cos(frame / 90) * 8;
  return (
    <AbsoluteFill style={{backgroundColor: colors.bg}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x}% ${y}%, ${accent}55 0%, ${accent}18 32%, transparent 62%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${100 - x}% 96%, ${accent}26 0%, transparent 45%)`,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

/** Oscilloscope-style glowing sine trace. */
export const Trace: React.FC<{
  color: string;
  cycles: number;
  amplitude: number;
  y: number;
  speed?: number;
  phase?: number;
  width?: number;
  draw?: number;
  strokeWidth?: number;
}> = ({color, cycles, amplitude, y, speed = 0.04, phase = 0, width = 1080, draw = 1, strokeWidth = 6}) => {
  const frame = useCurrentFrame();
  const steps = 240;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const env = Math.sin(t * Math.PI);
    const yy = y - amplitude * env * Math.sin(t * cycles * 2 * Math.PI + frame * speed + phase);
    d += `${i === 0 ? 'M' : 'L'}${(t * width).toFixed(1)},${yy.toFixed(1)}`;
  }
  const length = width * 1.6;
  const dash = {strokeDasharray: length, strokeDashoffset: length * (1 - draw)};
  return (
    <svg width={width} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={d} fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={strokeWidth * 5} strokeLinecap="round" style={{filter: 'blur(14px)', ...dash}} />
      <path d={d} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" style={dash} />
    </svg>
  );
};

/** Kicker + multi-line headline that springs in line by line. */
export const Caption: React.FC<{
  kicker: string;
  title: string;
  sub?: string;
  accent: string;
  top?: number;
  size?: number;
  delay?: number;
}> = ({kicker, title, sub, accent, top = 120, size = 76, delay = 4}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = (d: number) => spring({frame: frame - delay - d, fps, config: {damping: 200}});
  const lines = title.split('\n');
  const k = enter(0);
  return (
    <div style={{position: 'absolute', top, left: 72, right: 72, fontFamily: sans, textAlign: 'center'}}>
      <div
        style={{
          color: accent,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 8,
          opacity: k,
          transform: `translateY(${(1 - k) * 20}px)`,
          marginBottom: 22,
        }}
      >
        {kicker}
      </div>
      {lines.map((line, i) => {
        const p = enter(4 + i * 5);
        return (
          <div
            key={i}
            style={{
              color: colors.text,
              fontSize: size,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              opacity: p,
              transform: `translateY(${(1 - p) * 44}px)`,
            }}
          >
            {line}
          </div>
        );
      })}
      {sub ? (
        <div
          style={{
            color: colors.secondary,
            fontSize: 30,
            fontWeight: 500,
            marginTop: 22,
            opacity: enter(16),
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
};

/** iPhone-style frame playing a slice of the real device recording. */
export const Phone: React.FC<{from: number; accent: string; top?: number; width?: number; image?: string}> = ({
  from,
  accent,
  top = 430,
  width = 660,
  image,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const enter = spring({frame: frame - 2, fps, config: {damping: 18, mass: 0.9}});
  const drift = interpolate(frame, [0, durationInFrames], [1, 1.04]);
  const bezel = 16;
  const height = width / (1170 / 2532);
  return (
    <div
      style={{
        position: 'absolute',
        left: (1080 - width - bezel * 2) / 2,
        top,
        width: width + bezel * 2,
        height: height + bezel * 2,
        borderRadius: 104,
        padding: bezel,
        background: 'linear-gradient(160deg, #3a3f4b, #15171c 40%, #2a2e37)',
        boxShadow: `0 60px 120px rgba(0,0,0,0.7), 0 0 120px ${accent}40`,
        transform: `translateY(${(1 - enter) * 340}px) scale(${(0.9 + 0.1 * enter) * drift})`,
        transformOrigin: '50% 30%',
        opacity: Math.min(1, enter * 1.5),
      }}
    >
      <div style={{width: '100%', height: '100%', borderRadius: 90, overflow: 'hidden', background: '#000'}}>
        {image ? (
          <Img
            src={staticFile(image)}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        ) : (
          <OffthreadVideo
            src={staticFile('app.mp4')}
            trimBefore={Math.round(from * fps)}
            muted
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        )}
      </div>
    </div>
  );
};
