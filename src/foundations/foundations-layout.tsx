import type { ReactNode } from 'react';

export const FoundationsPage = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => (
  <div className="min-h-screen bg-background px-8 py-10 text-foreground">
    <header className="mb-10 max-w-3xl">
      <p className="mb-2 text-xs font-medium tracking-[-0.005rem] text-dark-400">Foundations</p>
      <h1 className="text-3xl font-semibold text-dark-800">{title}</h1>
      <p className="mt-2 text-sm font-regular text-dark-400">{description}</p>
    </header>
    {children}
  </div>
);

export const TokenLabel = ({ name, value }: { name: string; value: string }) => (
  <div className="mt-2">
    <p className="text-xs font-medium text-dark-800">{name}</p>
    <p className="font-regular text-xs text-dark-400">{value}</p>
  </div>
);
