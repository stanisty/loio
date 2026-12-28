'use client';

import { type ReactNode, useLayoutEffect, useRef, useState } from 'react';

type Props = {
  children: ReactNode | ReactNode[];
  placeholder: string;
  showAsterisk: boolean;
};

export const RequiredFieldWrapper = ({ children, placeholder, showAsterisk }: Props) => {
  const placeholderRef = useRef<HTMLSpanElement | null>(null);
  const [asteriskOffset, setAsteriskOffset] = useState(0);

  useLayoutEffect(() => {
    if (placeholderRef.current) {
      setAsteriskOffset(placeholderRef.current.offsetWidth);
    }
  }, [placeholder]);

  return (
    <div className="relative">
      <span ref={placeholderRef} className="font-regular pointer-events-none invisible absolute text-base">
        {placeholder}
      </span>
      {showAsterisk && asteriskOffset > 0 && (
        <span
          className="font-regular text-system-error absolute top-3 z-10 text-base"
          style={{ left: `calc(1.25rem + ${asteriskOffset}px - 2px)` }}
        >
          *
        </span>
      )}

      {children}
    </div>
  );
};
