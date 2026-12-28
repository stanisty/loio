'use client';

import { useEffect, useRef } from 'react';

import { type CustomHtmlSection } from '../types';

type Props = CustomHtmlSection & {
  className?: string;
};

export const CustomHtml = ({ html, className }: Props) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const isInitialRender = useRef(true);

  useEffect(() => {
    const host = hostRef.current;

    if (!host) {
      return;
    }

    const existingShadowRoot = host.shadowRoot;
    const shadowRoot = existingShadowRoot ?? host.attachShadow({ mode: 'open' });

    if (isInitialRender.current) {
      isInitialRender.current = false;

      if (existingShadowRoot) {
        return;
      }
    }

    shadowRoot.innerHTML = html;
  }, [html]);

  return (
    <div
      ref={hostRef}
      className={className}
      dangerouslySetInnerHTML={{
        __html: `<template shadowrootmode="open">${html}</template>`,
      }}
    />
  );
};
