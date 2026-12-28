import type { ReactNode } from 'react';

export const FoundationsPage = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => (
  <div className="loio-foundations min-h-screen px-8 py-10">
    <header className="mb-10 max-w-3xl">
      <p className="mb-2 text-xs font-medium tracking-[-0.005rem] text-content-secondary">Foundations</p>
      <h1 className="text-3xl font-semibold text-content-primary">{title}</h1>
      <p className="mt-2 text-sm font-regular text-content-secondary">{description}</p>
    </header>
    {children}
  </div>
);

export const TokenLabel = ({ name, value }: { name: string; value: string }) => (
  <div className="mt-2">
    <p className="text-xs font-medium text-content-primary">{name}</p>
    <p className="font-regular text-xs text-content-secondary">{value}</p>
  </div>
);
