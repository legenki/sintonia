import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {BandsScene, CtaScene, HookScene, MacScene, PhoneScene} from './scenes';
import {colors, copy, Lang} from './theme';

const T = 12;

type Scene = {frames: number; render: (c: (typeof copy)['en']) => React.ReactNode; enter?: 'fade' | 'slide'};

/** Seconds into the device recording where each clip starts. */
const scenes: Scene[] = [
  {frames: 120, render: (c) => <HookScene copy={c} />},
  {frames: 150, render: (c) => <PhoneScene caption={c.play} from={46} accent={colors.alpha} />},
  {frames: 120, render: (c) => <PhoneScene caption={c.library} from={17} accent={colors.delta} />, enter: 'slide'},
  {frames: 150, render: (c) => <PhoneScene caption={c.studio} from={36} accent={colors.alpha} />, enter: 'slide'},
  {frames: 135, render: (c) => <PhoneScene caption={c.curves} from={0} image="curves.png" accent={colors.theta} />, enter: 'slide'},
  {frames: 110, render: (c) => <BandsScene copy={c} />},
  {frames: 135, render: (c) => <PhoneScene caption={c.lock} from={84} accent={colors.theta} />},
  {frames: 105, render: (c) => <PhoneScene caption={c.export} from={62} accent={colors.theta} />, enter: 'slide'},
  {frames: 135, render: (c) => <MacScene copy={c} />},
  {frames: 150, render: (c) => <CtaScene copy={c} />},
];

export const PROMO_FRAMES = scenes.reduce((sum, s) => sum + s.frames, 0) - T * (scenes.length - 1);

export const Promo: React.FC<{lang: Lang}> = ({lang}) => {
  const c = copy[lang];
  return (
    <AbsoluteFill style={{backgroundColor: colors.bg}}>
      <TransitionSeries>
        {scenes.flatMap((scene, i) => [
          ...(i > 0
            ? [
                <TransitionSeries.Transition
                  key={`t${i}`}
                  presentation={scene.enter === 'slide' ? slide({direction: 'from-right'}) : fade()}
                  timing={linearTiming({durationInFrames: T})}
                />,
              ]
            : []),
          <TransitionSeries.Sequence key={`s${i}`} durationInFrames={scene.frames}>
            {scene.render(c)}
          </TransitionSeries.Sequence>,
        ])}
      </TransitionSeries>
      <Audio src={staticFile('soundtrack.wav')} volume={0.8} />
    </AbsoluteFill>
  );
};
