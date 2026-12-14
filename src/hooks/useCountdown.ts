import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/courseData';

export interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  expired: boolean;
}

function getDurationMs(): number {
  const { days, hours, minutes, seconds } = SITE_CONFIG.countdownDuration;
  return (days * 86400 + hours * 3600 + minutes * 60 + seconds) * 1000;
}

function createFreshEndTimestamp(): number {
  const computedEnd = Date.now() + getDurationMs();
  try {
    localStorage.setItem(SITE_CONFIG.countdownStorageKey, String(computedEnd));
  } catch {
    // Ignore storage failures in private browsing
  }
  return computedEnd;
}

function resolveEndTimestamp(): number {
  try {
    const saved = localStorage.getItem(SITE_CONFIG.countdownStorageKey);
    if (saved) {
      const parsed = Number(saved);
      if (!Number.isNaN(parsed) && parsed > 0) {
        if (parsed <= Date.now() && SITE_CONFIG.autoRenewCountdown) {
          return createFreshEndTimestamp();
        }
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return createFreshEndTimestamp();
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function computeState(targetTime: number): { state: CountdownState; nextTarget: number } {
  let effectiveTarget = targetTime;
  let diff = effectiveTarget - Date.now();

  if (diff <= 0) {
    if (SITE_CONFIG.autoRenewCountdown) {
      effectiveTarget = createFreshEndTimestamp();
      diff = effectiveTarget - Date.now();
    } else {
      return {
        state: { days: '00', hours: '00', minutes: '00', seconds: '00', expired: true },
        nextTarget: effectiveTarget,
      };
    }
  }

  const totalSeconds = Math.max(0, Math.floor(diff / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    state: {
      days: pad(days),
      hours: pad(hours),
      minutes: pad(minutes),
      seconds: pad(seconds),
      expired: false,
    },
    nextTarget: effectiveTarget,
  };
}

export function useCountdown(): CountdownState {
  const [targetTime, setTargetTime] = useState<number>(() => resolveEndTimestamp());
  const [countdown, setCountdown] = useState<CountdownState>(() => computeState(targetTime).state);

  useEffect(() => {
    const tick = () => {
      const { state, nextTarget } = computeState(targetTime);
      if (nextTarget !== targetTime) {
        setTargetTime(nextTarget);
      }
      setCountdown(state);
    };

    tick();
    const timerId = window.setInterval(tick, 1000);
    return () => window.clearInterval(timerId);
  }, [targetTime]);

  return countdown;
}
