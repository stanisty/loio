'use client';

import { type PointerEvent, useRef, useState } from 'react';

const SWIPE_THRESHOLD = 50;

export const useStepSlider = (slideCount: number) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const isFirst = activeIndex === 0;
  const isLast = activeIndex === slideCount - 1;

  const goToPrev = () => setActiveIndex((current) => Math.max(current - 1, 0));
  const goToNext = () => setActiveIndex((current) => Math.min(current + 1, slideCount - 1));

  const resetDrag = () => {
    dragStartX.current = null;
    setDragOffset(0);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) {
      return;
    }

    setDragOffset(event.clientX - dragStartX.current);
  };

  const handlePointerUp = () => {
    if (dragOffset <= -SWIPE_THRESHOLD) {
      goToNext();
    } else if (dragOffset >= SWIPE_THRESHOLD) {
      goToPrev();
    }

    resetDrag();
  };

  return {
    activeIndex,
    setActiveIndex,
    dragOffset,
    isFirst,
    isLast,
    goToPrev,
    goToNext,
    pointerHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: resetDrag,
    },
  };
};
