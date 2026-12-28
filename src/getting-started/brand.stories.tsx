import type { Meta, StoryObj } from '@storybook/react-vite';

import { Logo } from '@/components/atoms/logo';

const meta: Meta = {
  title: 'Getting Started/Brand',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

const principles = [
  {
    title: 'Monochrome hierarchy',
    body: 'Near-black text, quiet neutrals, and one brand green keep the interface calm and readable.',
  },
  {
    title: 'Generous whitespace',
    body: 'Layouts stay airy so documents, forms, and actions remain easy to scan.',
  },
  {
    title: 'Crisp 1px borders',
    body: 'Hairline borders define structure. Surfaces stay flat, with no heavy drop shadows.',
  },
  {
    title: 'Light, fast motion',
    body: 'Micro-interactions use short durations and respect prefers-reduced-motion.',
  },
];

export const Brand: Story = {
  render: () => (
    <div className="loio-portal">
      <header className="loio-portal-header">
        <div>
          <h1>Brand</h1>
          <p>Logo, brand color, and the visual principles behind the Loio product.</p>
        </div>
      </header>

      <section className="loio-brand-hero">
        <div className="loio-brand-lockup">
          <Logo icon={{ background: true }} />
        </div>
        <div className="loio-brand-lockup loio-brand-lockup-inverse">
          <Logo inverted icon={{ background: true }} />
        </div>
      </section>

      <section className="loio-brand-color">
        <div className="loio-brand-swatch" />
        <div>
          <p className="loio-intro-card-title">Grass Green</p>
          <p className="loio-intro-card-caption">Primary brand color · #D8EF75 · grass-green-100</p>
          <div className="loio-brand-scale">
            <span style={{ background: '#D8EF75' }}>100</span>
            <span style={{ background: '#D1EC5B' }}>200</span>
            <span style={{ background: '#CCEA48' }}>300</span>
          </div>
        </div>
      </section>

      <section className="loio-principle-grid">
        {principles.map((principle) => (
          <article key={principle.title} className="loio-principle-card">
            <h2>{principle.title}</h2>
            <p>{principle.body}</p>
          </article>
        ))}
      </section>

      <footer className="loio-portal-footer">
        <span>Loio Design System · v1</span>
        <a href="https://loio.com" target="_blank" rel="noreferrer">
          loio.com ↗
        </a>
      </footer>
    </div>
  ),
};
