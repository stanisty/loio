import { useEffect, type ReactNode } from 'react';

const PUBLIC_PREFIXES = ['/next-assets/', '/placeholders/'];

const publicBase = () => {
  const { pathname } = window.location;
  return pathname.slice(0, pathname.lastIndexOf('/') + 1);
};

const unwrapNextImage = (value: string) => {
  try {
    const url = new URL(value, window.location.origin);
    if (url.pathname === '/_next/image' || url.pathname.endsWith('/_next/image')) {
      return url.searchParams.get('url') ?? value;
    }
  } catch {
    return value;
  }

  return value;
};

const rewriteUrl = (value: string, base: string) => {
  const unwrapped = unwrapNextImage(value);

  if (!PUBLIC_PREFIXES.some((prefix) => unwrapped.startsWith(prefix))) {
    return unwrapped;
  }

  if (base === '/') {
    return unwrapped;
  }

  return `${base.replace(/\/$/, '')}${unwrapped}`;
};

const rewriteSrcset = (value: string, base: string) =>
  value
    .split(',')
    .map((part) => {
      const trimmed = part.trim();
      const [url, descriptor] = trimmed.split(/\s+/, 2);
      const rewritten = rewriteUrl(url, base);
      return descriptor ? `${rewritten} ${descriptor}` : rewritten;
    })
    .join(', ');

const rewritePublicAssets = () => {
  const base = publicBase();

  document.querySelectorAll('img, source').forEach((node) => {
    const src = node.getAttribute('src');
    if (src) {
      const next = rewriteUrl(src, base);
      if (next !== src) {
        node.setAttribute('src', next);
      }
    }

    const srcset = node.getAttribute('srcset');
    if (srcset) {
      const next = rewriteSrcset(srcset, base);
      if (next !== srcset) {
        node.setAttribute('srcset', next);
      }
    }
  });
};

export const PreviewFrame = ({ children, theme = 'light' }: { children: ReactNode; theme?: 'light' | 'dark' }) => {
  document.body.classList.add('tailwind');
  document.documentElement.dataset.theme = theme;
  document.body.dataset.theme = theme;
  document.body.classList.toggle('dark', theme === 'dark');

  useEffect(() => {
    rewritePublicAssets();

    const observer = new MutationObserver(() => {
      rewritePublicAssets();
    });

    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['src', 'srcset'],
    });

    return () => observer.disconnect();
  }, []);

  return children;
};
