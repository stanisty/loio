'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type DeviceType = 'desktop' | 'tablet' | 'mobile';

const DEFAULT_MOBILE_WIDTH = 30;
const DEFAULT_TABLET_WIDTH = 64;

function getMaxWidthQuery(width: number) {
  return `(max-width: calc(${width}rem - 0.1px))`;
}

function getDeviceType(mobile: number, tablet: number): DeviceType {
  if (window.matchMedia(getMaxWidthQuery(mobile)).matches) {
    return 'mobile';
  }

  if (window.matchMedia(getMaxWidthQuery(tablet)).matches) {
    return 'tablet';
  }

  return 'desktop';
}

function getServerDeviceType(): DeviceType {
  return 'desktop';
}

export function useDeviceType(mobile = DEFAULT_MOBILE_WIDTH, tablet = DEFAULT_TABLET_WIDTH): DeviceType {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const queries = [mobile, tablet].map((width) => window.matchMedia(getMaxWidthQuery(width)));

      queries.forEach((query) => query.addEventListener('change', onChange));

      return () => {
        queries.forEach((query) => query.removeEventListener('change', onChange));
      };
    },
    [mobile, tablet]
  );

  const getSnapshot = useCallback(() => getDeviceType(mobile, tablet), [mobile, tablet]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerDeviceType);
}

export function isDesktop(tablet = DEFAULT_TABLET_WIDTH) {
  try {
    return !window.matchMedia(getMaxWidthQuery(tablet)).matches;
  } catch {
    return false;
  }
}
