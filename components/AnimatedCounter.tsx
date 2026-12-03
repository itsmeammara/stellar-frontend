'use client';

import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  trigger?: boolean;
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  duration = 1.6,
  className = '',
  trigger,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const internalInView = useInView(ref, { once: false, amount: 0.25 });
  const isActive = trigger !== undefined ? trigger : internalInView;
  const [displayValue, setDisplayValue] = useState(0);

  const decimals = Number.isInteger(value)
    ? 0
    : (value.toString().split('.')[1]?.length ?? 1);

  useEffect(() => {
    let rafId = 0;

    if (!isActive) {
      rafId = requestAnimationFrame(() => {
        setDisplayValue(0);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const startTime = performance.now();
    const durationMs = duration * 1000;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = eased * value;

      setDisplayValue(next);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isActive, value, duration]);

  const formatted =
    decimals > 0
      ? displayValue.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(displayValue).toLocaleString('en-US');

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
