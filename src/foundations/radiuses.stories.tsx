import type { Meta, StoryObj } from '@storybook/react-vite';

import { FoundationsPage, TokenLabel } from './foundations-layout';

const radiuses = [
  ['xs', '0.125rem'],
  ['xs-2', '0.25rem'],
  ['sm', '0.375rem'],
  ['md', '0.5rem'],
  ['lg', '0.625rem'],
  ['2lg', '0.75rem'],
  ['xl', '0.875rem'],
  ['2xl', '1rem'],
  ['3xl', '1.5rem'],
  ['4xl', '2rem'],
] as const;

const meta: Meta = {
  title: 'Foundations/Radiuses',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const Radiuses: Story = {
  render: () => (
    <FoundationsPage title="Radiuses" description="Radius tokens from src/styles/theme/radiuses.css.">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
        {radiuses.map(([name, value]) => (
          <div key={name}>
            <div className="h-20 border border-dark-800 bg-paper-100" style={{ borderRadius: value }} />
            <TokenLabel name={`--radius-${name}`} value={value} />
          </div>
        ))}
      </div>
    </FoundationsPage>
  ),
};
