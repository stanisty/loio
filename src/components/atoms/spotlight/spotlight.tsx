import { cn } from '@/lib/utils';
import { type ReactNode, useRef } from 'react';
import { createPortal } from 'react-dom';

type Props = {
  open: boolean;
  onClose: () => void;
  clone: ReactNode;
  className?: string;
  overlayClassName?: string;
  cloneClassName?: string;
  children: ReactNode;
};

export const Spotlight = (props: Props) => {
  const { open, onClose, clone, className, overlayClassName, cloneClassName, children } = props;

  const rowRef = useRef<HTMLDivElement>(null);

  const rowRect = open ? rowRef.current?.getBoundingClientRect() : null;
  const dialogRect = rowRect ? rowRef.current?.closest('[data-slot="dialog-content"]')?.getBoundingClientRect() : null;

  return (
    <div ref={rowRef} className={className}>
      {children}

      {rowRect &&
        createPortal(
          <>
            <div
              className={cn(
                'fixed z-50 bg-black/40',
                dialogRect ? 'rounded-2lg' : 'inset-0 backdrop-blur-sm',
                overlayClassName
              )}
              style={
                dialogRect
                  ? {
                      top: dialogRect.top,
                      left: dialogRect.left,
                      width: dialogRect.width,
                      height: dialogRect.height,
                    }
                  : undefined
              }
              onClick={onClose}
            />

            <div
              aria-hidden
              className={cn(className, 'fixed z-[51] rounded-md bg-white-850', cloneClassName)}
              style={{
                top: rowRect.top,
                left: rowRect.left,
                width: rowRect.width,
                height: rowRect.height,
              }}
              onClick={onClose}
            >
              {clone}
            </div>
          </>,
          document.body,
        )}
    </div>
  );
};
