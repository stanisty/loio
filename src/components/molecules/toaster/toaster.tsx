'use client';

import type { CSSProperties } from 'react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

const toastOptions: ToasterProps['toastOptions'] = {
  className: 'w-[356px]! py-4! px-4! flex! items-center! gap-3! rounded-lg! shadow-lg!',
  classNames: {
    title: 'text-dark-800! font-medium! text-sm! font-main! leading-5!',
    description: 'text-dark-400! font-normal! text-sm! font-main! leading-5!',
    actionButton: 'bg-dark-800! text-content-inverse! self-center! rounded-md! border-none!',
    icon: 'mr-0! size-[22px]! [&>svg]:size-[22px]! text-dark-800!',
    error: '[&_[data-icon]]:text-[var(--color-system-error)]!',
  },
};

const Toaster = (props: ToasterProps) => (
  <Sonner
    theme="light"
    richColors
    className="toaster group"
    toastOptions={toastOptions}
    style={{
      '--normal-bg': 'var(--color-surface-default)',
      '--normal-text': 'var(--color-dark-800)',
      '--normal-border': 'var(--color-grey-200)',
      '--success-bg': 'var(--color-surface-default)',
      '--success-border': 'var(--color-grey-200)',
      '--error-bg': 'var(--color-status-error-surface)',
      '--error-border': 'var(--color-system-error)',
    } as CSSProperties}
    {...props}
  />
);

export { Toaster };
