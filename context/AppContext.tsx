'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { translations, type Language } from '@/lib/translations';

export type SoundType = 'hover' | 'click' | 'nav' | 'menu';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  soundOn: boolean;
  toggleSound: () => void;
  playTone: (type?: SoundType) => void;
  t: (typeof translations)[Language];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const TONE_PRESETS: Record<
  SoundType,
  { startHz: number; endHz: number; duration: number; gain: number }
> = {
  hover: { startHz: 660, endHz: 740, duration: 0.035, gain: 0.012 },
  click: { startHz: 520, endHz: 380, duration: 0.045, gain: 0.025 },
  nav: { startHz: 420, endHz: 560, duration: 0.07, gain: 0.024 },
  menu: { startHz: 320, endHz: 440, duration: 0.08, gain: 0.024 },
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const triggerTone = useCallback((type: SoundType = 'click') => {
    if (typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const preset = TONE_PRESETS[type];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(preset.startHz, now);
    osc.frequency.exponentialRampToValueAtTime(
      preset.endHz,
      now + preset.duration,
    );

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(preset.gain, now + 0.006);
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      now + preset.duration,
    );

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + preset.duration + 0.01);
  }, []);

  const playTone = useCallback(
    (type: SoundType = 'click') => {
      if (!soundOn) return;
      triggerTone(type);
    },
    [soundOn, triggerTone],
  );

  const toggleLanguage = useCallback(() => {
    if (soundOn) triggerTone('click');
    setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
  }, [soundOn, triggerTone]);

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) {
        triggerTone('nav');
      }
      return next;
    });
  }, [triggerTone]);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      soundOn,
      toggleSound,
      playTone,
      t: translations[language],
    }),
    [language, soundOn, toggleLanguage, toggleSound, playTone],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
