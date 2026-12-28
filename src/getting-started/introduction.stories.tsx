import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ReactNode } from 'react';

import { Button } from '@/components/atoms/button';
import { Input } from '@/components/atoms/input';
import { Logo } from '@/components/atoms/logo';

import { goToStory } from './navigate';

const meta: Meta = {
  title: 'Getting Started/Introduction',
  parameters: {
    layout: 'fullscreen',
    docs: { disable: true },
  },
};

export default meta;
type Story = StoryObj;

const swatches = ['#386BD2', '#0A0A0A', '#FFFFFF', '#D8EF75', '#F2F2F2', '#BC281F'];

const PreviewCard = ({
  title,
  caption,
  path,
  children,
}: {
  title: string;
  caption: string;
  path: string;
  children: ReactNode;
}) => (
  <a
    className="loio-intro-card"
    href={`?path=${path}`}
    onClick={(event) => {
      event.preventDefault();
      goToStory(path);
    }}
  >
    <div className="loio-intro-card-preview">{children}</div>
    <div className="loio-intro-card-meta">
      <p className="loio-intro-card-title">{title}</p>
      <p className="loio-intro-card-caption">{caption}</p>
    </div>
  </a>
);

const IntroductionPage = () => {
  const [copied, setCopied] = useState(false);

  const copyPage = async () => {
    try {
      await navigator.clipboard.writeText(window.parent?.location.href ?? window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="loio-portal">
      <header className="loio-portal-header">
        <div>
          <h1>Loio</h1>
          <p>
            Loio is a web-first design system for document workflows. It provides tokens, components, and patterns for
            search, editing, signing, and collaboration.
          </p>
        </div>
        <button type="button" className="loio-copy-button" onClick={copyPage}>
          {copied ? 'Copied' : 'Copy page'}
        </button>
      </header>

      <div className="loio-intro-grid">
        <PreviewCard
          title="Brand"
          caption="Logo, brand color, and design principles."
          path="/story/getting-started-brand--brand"
        >
          <Logo inverted={typeof document !== 'undefined' && document.body.dataset.theme === 'dark'} icon={{ background: true }} />
        </PreviewCard>

        <PreviewCard
          title="Colors"
          caption="Brand green, neutrals, and status colors."
          path="/story/foundations-colors--colors"
        >
          <div className="loio-swatch-row">
            {swatches.map((color) => (
              <span key={color} className="loio-swatch" style={{ background: color }} />
            ))}
          </div>
        </PreviewCard>

        <PreviewCard
          title="Typography"
          caption="Geist"
          path="/story/foundations-typography--typography"
        >
          <div className="loio-type-specimen">
            <span>Aa</span>
            <small>Geist</small>
          </div>
        </PreviewCard>

        <PreviewCard
          title="Components"
          caption="77 components with interactive controls."
          path="/docs/components-atoms-button--docs"
        >
          <div className="loio-mini-form" aria-hidden="true">
            <Input placeholder="Search documents" size="sm" />
            <div className="loio-mini-form-actions">
              <Button variant="ghost" size="sm">
                Cancel
              </Button>
              <Button size="sm">Continue</Button>
            </div>
          </div>
        </PreviewCard>
      </div>

      <footer className="loio-portal-footer">
        <span>Loio Design System · v1</span>
        <a href="https://loio.com" target="_blank" rel="noreferrer">
          loio.com ↗
        </a>
      </footer>
    </div>
  );
};

export const Introduction: Story = {
  render: () => <IntroductionPage />,
};
