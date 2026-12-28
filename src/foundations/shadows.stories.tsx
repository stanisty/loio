import type { Meta, StoryObj } from '@storybook/react-vite';

import { FoundationsPage, TokenLabel } from './foundations-layout';

const shadows = [
  ['2xs', '0 1px 0 0 rgb(0 0 0 / 5%)'],
  ['xs', '0 1px 2px 0 rgb(0 0 0 / 5%)'],
  ['sm-1', '0 1px 4px 0 rgb(0 0 0 / 10%)'],
  ['sm-2', '0 1px 2px -1px rgb(0 0 0 / 10%)'],
  ['md-1', '0 4px 6px -1px rgb(0 0 0 / 10%)'],
  ['md-2', '0 2px 4px -2px rgb(0 0 0 / 10%)'],
  ['lg-1', '0 10px 15px -3px rgb(0 0 0 / 10%)'],
  ['lg-2', '0 4px 6px -4px rgb(0 0 0 / 10%)'],
  ['xl-1', '0 20px 25px -5px rgb(0 0 0 / 10%)'],
  ['xl-2', '0 8px 10px -6px rgb(0 0 0 / 10%)'],
  ['2xl', '0 25px 50px -12px rgb(0 0 0 / 25%)'],
  [
    'drop-light',
    '0 -4px 24px -12px rgb(0 0 0 / 3%), 0 4px 16px -12px rgb(0 0 0 / 3%), 0 0 1px -2px rgb(0 0 0 / 20%), 0 0 2px 1px rgb(0 0 0 / 5%)',
  ],
  ['focus-dark', '0 0 0 1px var(--color-dark-800), 0 0 0 3px var(--color-celtic-blue-100)'],
] as const;

const meta: Meta = {
  title: 'Foundations/Shadows',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const Shadows: Story = {
  render: () => (
    <FoundationsPage title="Shadows" description="Shadow tokens from src/styles/theme/shadows.css.">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
        {shadows.map(([name, value]) => (
          <div key={name}>
            <div className="h-24 rounded-md bg-white" style={{ boxShadow: value }} />
            <TokenLabel name={`--shadow-${name}`} value={value} />
          </div>
        ))}
      </div>
    </FoundationsPage>
  ),
};
