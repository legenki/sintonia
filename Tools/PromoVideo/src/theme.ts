export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const colors = {
  bg: '#07080B',
  text: '#F3F5F8',
  secondary: '#9BA3B4',
  delta: '#5B63F6',
  theta: '#A855F7',
  alpha: '#1AD9C5',
  beta: '#F5A623',
  gamma: '#FF6B5B',
};

export const bands = [
  {glyph: 'δ', name: 'Delta', range: '0.5–4 Hz', color: colors.delta, cycles: 1.5},
  {glyph: 'θ', name: 'Theta', range: '4–8 Hz', color: colors.theta, cycles: 2.5},
  {glyph: 'α', name: 'Alpha', range: '8–13 Hz', color: colors.alpha, cycles: 4},
  {glyph: 'β', name: 'Beta', range: '13–30 Hz', color: colors.beta, cycles: 6.5},
  {glyph: 'γ', name: 'Gamma', range: '30–60 Hz', color: colors.gamma, cycles: 10},
];

export const sans = '-apple-system, "SF Pro Display", "Helvetica Neue", Arial, sans-serif';
export const serif = '"New York", Georgia, "Times New Roman", serif';

export type Lang = 'en' | 'ru';

type Caption = {kicker: string; title: string; sub?: string};

export type Copy = {
  hook: Caption;
  play: Caption;
  library: Caption;
  studio: Caption;
  curves: Caption;
  bands: Caption;
  lock: Caption;
  export: Caption;
  mac: Caption;
  cta: {subtitle: string; store: string; footer: string};
};

export const copy: Record<Lang, Copy> = {
  en: {
    hook: {kicker: 'SINTONIA', title: 'Tune your mind\nto the right wave.'},
    play: {kicker: 'PLAY', title: '18 sessions for\nfocus, calm and sleep'},
    library: {kicker: 'LIBRARY', title: 'Focus. Relax. Sleep.\nMeditate. Create.'},
    studio: {
      kicker: 'STUDIO',
      title: 'Design your\nown session',
      sub: 'Up to 10 voices · binaural, monaural, isochronic',
    },
    curves: {kicker: 'CURVES', title: 'Shape every parameter\nover time', sub: 'Beat, carrier and volume automation'},
    bands: {kicker: 'LIVE', title: 'See every brainwave\nband as it plays'},
    lock: {kicker: 'LOCK SCREEN', title: 'Your session,\nright on the Lock Screen'},
    export: {kicker: 'EXPORT', title: 'Take it anywhere:\nWAV and M4A'},
    mac: {kicker: 'MAC', title: 'Also on your Mac', sub: 'Player, Library and Studio windows, plus a menu bar player'},
    cta: {
      subtitle: 'Brainwave Studio',
      store: 'Available on the App Store',
      footer: 'No account · No ads · Works offline',
    },
  },
  ru: {
    hook: {kicker: 'SINTONIA', title: 'Настройся\nна нужную волну.'},
    play: {kicker: 'СЛУШАЙ', title: '18 сессий для фокуса,\nотдыха и сна'},
    library: {kicker: 'БИБЛИОТЕКА', title: 'Фокус. Отдых. Сон.\nМедитация. Творчество.'},
    studio: {
      kicker: 'СТУДИЯ',
      title: 'Создай свою\nсессию',
      sub: 'До 10 голосов · бинауральные, монауральные, изохронные',
    },
    curves: {kicker: 'КРИВЫЕ', title: 'Меняй любой параметр\nво времени', sub: 'Автоматизация биений, несущей и громкости'},
    bands: {kicker: 'В РЕАЛЬНОМ ВРЕМЕНИ', title: 'Видно каждый\nдиапазон волн'},
    lock: {kicker: 'ЭКРАН БЛОКИРОВКИ', title: 'Сессия прямо\nна экране блокировки'},
    export: {kicker: 'ЭКСПОРТ', title: 'Слушай где угодно:\nWAV и M4A'},
    mac: {kicker: 'MAC', title: 'И на твоём Mac', sub: 'Окна плеера, библиотеки и студии и плеер в строке меню'},
    cta: {
      subtitle: 'Brainwave Studio',
      store: 'Доступно в App Store',
      footer: 'Без аккаунта · Без рекламы · Офлайн',
    },
  },
};
