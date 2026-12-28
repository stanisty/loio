'use client';

import useMedia from 'react-use/lib/useMedia';
import { useMemo } from 'react';


export const useBreakpoint = () => {
  const is2Xs = useMedia(`(max-width: calc(23.375rem - 0.11px))`, false);
  const isXs = useMedia(`(max-width: calc(30rem - 0.1px))`, false);
  const isSm = useMedia(`(max-width: calc(50rem - 0.1px))`, false);
  const isMd = useMedia(`(max-width: calc(64rem - 0.1px))`, false);
  const isLg = useMedia(`(max-width: calc(80rem - 0.1px))`, false);
  const isXl = useMedia(`(max-width: calc(90rem - 0.1px))`, false);
  const is2Xl = useMedia(`(max-width: calc(120rem - 0.1px))`, false);

  return useMemo(() => {
    if (is2Xs) return '2xs';
    if (isXs) return 'xs';
    if (isSm) return 'sm';
    if (isMd) return 'md';
    if (isLg) return 'lg';
    if (isXl) return 'xl';
    if (is2Xl) return '2xl';

    return 'xl';
  }, [is2Xl, isLg, isMd, isSm, isXl, isXs, is2Xs]);
};
