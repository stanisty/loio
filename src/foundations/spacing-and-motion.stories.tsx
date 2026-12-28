import type { Meta, StoryObj } from '@storybook/react-vite';

import { FoundationsPage, TokenLabel } from './foundations-layout';

const spacing = [
  ['inset-xs', '0.25rem'],
  ['inset-sm', '0.5rem'],
  ['inset-md', '0.75rem'],
  ['inset-lg', '1rem'],
  ['inset-xl', '1.5rem'],
  ['stack-sm', '0.5rem'],
  ['stack-md', '0.75rem'],
  ['stack-lg', '1rem'],
  ['stack-xl', '1.5rem'],
  ['inline-sm', '0.5rem'],
  ['inline-md', '0.75rem'],
  ['control-sm', '2rem'],
  ['control-md', '2.25rem'],
  ['control-lg', '2.75rem'],
] as const;

const durations = [
  ['fast', '150ms'],
  ['normal', '200ms'],
  ['slow', '300ms'],
  ['moderate', '400ms'],
  ['slower', '500ms'],
] as const;

const easings = [
  ['standard', 'cubic-bezier(0.2, 0, 0, 1)'],
  ['in', 'cubic-bezier(0.4, 0, 1, 1)'],
  ['out', 'cubic-bezier(0, 0, 0.2, 1)'],
  ['in-out', 'cubic-bezier(0.4, 0, 0.2, 1)'],
  ['linear', 'linear'],
] as const;

const meta: Meta = {
  title: 'Foundations/Spacing & Motion',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const SpacingAndMotion: Story = {
  render: () => (
    <FoundationsPage
      title="Spacing & Motion"
      description="Semantic spacing aliases and motion tokens from src/styles/theme/spacing.css and motion.css. Numeric Tailwind spacing remains available. Animations respect prefers-reduced-motion."
    >
      <div className="flex flex-col gap-12">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-content-primary">Spacing</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {spacing.map(([name, value]) => (
              <div key={name} className="rounded-md border border-border-default p-3">
                <div className="flex h-10 items-end">
                  <div className="rounded-sm bg-action-primary" style={{ width: value, height: value }} />
                </div>
                <TokenLabel name={`--spacing-${name}`} value={value} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-content-primary">Duration</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {durations.map(([name, value]) => (
              <div key={name} className="rounded-md border border-border-default p-3">
                <TokenLabel name={`--duration-${name}`} value={value} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-content-primary">Easing</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {easings.map(([name, value]) => (
              <div key={name} className="rounded-md border border-border-default p-3">
                <TokenLabel name={`--ease-${name}`} value={value} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </FoundationsPage>
  ),
};
