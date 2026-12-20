import React from 'react';
import {Img, interpolate, interpolateColors, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop, Caption, Phone, Trace} from './components';
import {bands, colors, Copy, sans, serif} from './theme';

/** Opening: stereo traces draw in, then the promise. */
export const HookScene: React.FC<{copy: Copy}> = ({copy}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const draw = interpolate(frame, [0, 40], [0, 1], {extrapolateRight: 'clamp'});
  const icon = spring({frame: frame - 30, fps, config: {damping: 14}});
  return (
    <Backdrop accent={colors.alpha}>
      <Trace color={colors.alpha} cycles={3} amplitude={150} y={1260} draw={draw} speed={0.07} />
      <Trace color={colors.beta} cycles={3.4} amplitude={120} y={1260} draw={draw} speed={0.06} phase={1.2} />
      <Img
        src={staticFile('icon.png')}
        style={{
          position: 'absolute',
          left: 540 - 90,
          top: 360,
          width: 180,
          height: 180,
          borderRadius: 42,
          transform: `scale(${icon})`,
          boxShadow: `0 0 80px ${colors.alpha}66`,
        }}
      />
      <Caption {...copy.hook} accent={colors.alpha} top={600} size={96} delay={36} />
    </Backdrop>
  );
};

/** A caption over the real app recording. */
export const PhoneScene: React.FC<{caption: Copy['play']; from: number; accent: string; image?: string}> = ({
  caption,
  from,
  accent,
  image,
}) => (
  <Backdrop accent={accent}>
    <Phone from={from} accent={accent} top={caption.sub ? 470 : 430} image={image} />
    <Caption {...caption} accent={accent} top={96} />
  </Backdrop>
);

/** The three Mac windows stacking in, as they sit on a desktop. */
export const MacScene: React.FC<{copy: Copy}> = ({copy}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const windows = [
    {src: 'mac-library.jpg', w: 600, h: 600 * (640 / 780), left: 30, top: 560, delay: 6, rot: -3},
    {src: 'mac-studio.jpg', w: 900, h: 900 * (740 / 1160), left: 90, top: 820, delay: 14, rot: 0},
    {src: 'mac-player.jpg', w: 360, h: 360 * (700 / 430), left: 680, top: 1150, delay: 22, rot: 3},
  ];
  return (
    <Backdrop accent={colors.delta}>
      <Caption {...copy.mac} accent={colors.delta} top={120} />
      {windows.map((win) => {
        const p = spring({frame: frame - win.delay, fps, config: {damping: 16}});
        const float = Math.sin((frame + win.delay * 4) / 28) * 6;
        return (
          <Img
            key={win.src}
            src={staticFile(win.src)}
            style={{
              position: 'absolute',
              left: win.left,
              top: win.top,
              width: win.w,
              height: win.h,
              borderRadius: 22,
              boxShadow: '0 40px 90px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.12)',
              opacity: p,
              transform: `translateY(${(1 - p) * 220 + float}px) rotate(${win.rot}deg) scale(${0.9 + 0.1 * p})`,
            }}
          />
        );
      })}
    </Backdrop>
  );
};

/** The five bands, delta to gamma, with a trace that speeds up as it climbs. */
export const BandsScene: React.FC<{copy: Copy}> = ({copy}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame, [12, 60], [0, 4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const active = Math.round(progress);
  const color = interpolateColors(progress, [0, 1, 2, 3, 4], bands.map((b) => b.color));
  const cycles = interpolate(progress, [0, 1, 2, 3, 4], bands.map((b) => b.cycles));
  return (
    <Backdrop accent={color}>
      <Caption {...copy.bands} accent={color} top={150} />
      <div style={{position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34}}>
        {bands.map((band, i) => {
          const pop = spring({frame: frame - 4 - i * 4, fps, config: {damping: 14}});
          const isActive = i === active;
          return (
            <div key={band.glyph} style={{textAlign: 'center', width: 160, transform: `scale(${pop * (isActive ? 1.18 : 0.9)})`}}>
              <div
                style={{
                  fontFamily: serif,
                  fontSize: 150,
                  fontWeight: 300,
                  color: isActive ? '#fff' : `${band.color}99`,
                  textShadow: isActive ? `0 0 40px ${band.color}` : 'none',
                  lineHeight: 1,
                }}
              >
                {band.glyph}
              </div>
              <div style={{fontFamily: sans, fontSize: 24, fontWeight: 700, letterSpacing: 3, color: band.color, marginTop: 18}}>
                {band.name.toUpperCase()}
              </div>
              <div style={{fontFamily: sans, fontSize: 20, color: colors.secondary, marginTop: 6}}>{band.range}</div>
            </div>
          );
        })}
      </div>
      <Trace color={color} cycles={cycles} amplitude={120} y={1380} speed={0.12} strokeWidth={7} />
    </Backdrop>
  );
};

/** Closing card: icon, name and where to get it. */
export const CtaScene: React.FC<{copy: Copy}> = ({copy}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const icon = spring({frame: frame - 4, fps, config: {damping: 12}});
  const text = (d: number) => spring({frame: frame - d, fps, config: {damping: 200}});
  const color = interpolateColors((frame / 30) % 5, [0, 1, 2, 3, 4, 5], [...bands.map((b) => b.color), bands[0].color]);
  return (
    <Backdrop accent={color}>
      {[0, 1, 2].map((ring) => {
        const t = ((frame + ring * 20) % 60) / 60;
        return (
          <div
            key={ring}
            style={{
              position: 'absolute',
              left: 540 - 160,
              top: 560 - 160,
              width: 320,
              height: 320,
              borderRadius: '50%',
              border: `3px solid ${color}`,
              opacity: (1 - t) * 0.5 * icon,
              transform: `scale(${1 + t * 1.4})`,
            }}
          />
        );
      })}
      <Img
        src={staticFile('icon.png')}
        style={{
          position: 'absolute',
          left: 540 - 140,
          top: 560 - 140,
          width: 280,
          height: 280,
          borderRadius: 64,
          transform: `scale(${icon})`,
          boxShadow: `0 0 120px ${color}88`,
        }}
      />
      <div style={{position: 'absolute', top: 820, left: 0, right: 0, textAlign: 'center', fontFamily: sans}}>
        <div style={{fontSize: 128, fontWeight: 800, color: colors.text, letterSpacing: -3, opacity: text(14), transform: `translateY(${(1 - text(14)) * 40}px)`}}>
          Sintonia
        </div>
        <div style={{fontSize: 44, fontWeight: 500, color: colors.secondary, marginTop: 4, opacity: text(20)}}>{copy.cta.subtitle}</div>
        <div
          style={{
            display: 'inline-block',
            marginTop: 90,
            padding: '30px 64px',
            borderRadius: 999,
            background: colors.text,
            color: colors.bg,
            fontSize: 42,
            fontWeight: 700,
            opacity: text(28),
            transform: `scale(${0.85 + 0.15 * text(28)})`,
          }}
        >
          {copy.cta.store}
        </div>
        <div style={{fontSize: 30, color: colors.secondary, marginTop: 70, opacity: text(36)}}>{copy.cta.footer}</div>
      </div>
      <Trace color={color} cycles={4} amplitude={70} y={1700} speed={0.08} strokeWidth={5} />
    </Backdrop>
  );
};

