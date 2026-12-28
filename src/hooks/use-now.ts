// hooks/useNow.ts
'use client';

import { useEffect, useState } from 'react';

export const useNow = (stepMs = 5_000, pauseWhenHidden = true) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;

    const tick = () => setNow(Date.now());
    const start = () => {
      tick();
      timer = setInterval(tick, stepMs);
    };
    const stop = () => {
      if (timer) clearInterval(timer);
      timer = undefined;
    };

    if (pauseWhenHidden) {
      const onVis = () => (document.hidden ? stop : start)();

      document.addEventListener('visibilitychange', onVis);
      if (!document.hidden) start();

      return () => {
        document.removeEventListener('visibilitychange', onVis);
        stop();
      };
    }

    start();
    return () => stop();
  }, [stepMs, pauseWhenHidden]);

  return now;
};
