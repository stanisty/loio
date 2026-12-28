import type { Meta, StoryObj } from '@storybook/react-vite';

import { FoundationsPage, TokenLabel } from './foundations-layout';

const weights = [
  ['thin', '240', 'font-thin'],
  ['extralight', '280', 'font-extralight'],
  ['light', '320', 'font-light'],
  ['normal', '360', 'font-normal'],
  ['regular', '420', 'font-regular'],
  ['medium', '480', 'font-medium'],
  ['semibold', '540', 'font-semibold'],
  ['bold', '600', 'font-bold'],
  ['extrabold', '640', 'font-extrabold'],
  ['black', '780', 'font-black'],
] as const;

const sizes = [
  ['text-2xs', '--text-2xs', '0.5rem / 0.5rem'],
  ['text-1.5xs', '--text-1.5xs', '0.625rem / 0.75rem'],
  ['text-xs', '--text-xs', '0.75rem / 1rem'],
  ['text-sm', '--text-sm', '0.875rem / 1.25rem'],
  ['text-base', '--leading-base', '1rem / 1.5rem'],
  ['text-xl', '--text-xl', '1.25rem / 1.75rem'],
  ['text-2xl', '--text-2xl', '1.5rem / 2rem'],
  ['text-3xl', '--text-3xl', '1.875rem / 2.25rem'],
  ['text-4-xl', '--text-4xl', '2.25rem / 2.75rem'],
  ['text-5-xl', '--text-5xl', '3rem / 3.75rem'],
  ['text-6-xl', '--text-6xl', '3.75rem / 4.75rem'],
] as const;

const meta: Meta = {
  title: 'Foundations/Typography',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const Typography: Story = {
  render: () => (
    <FoundationsPage
      title="Typography"
      description="Geist family, weight tokens, and the kit text utilities from src/styles/theme/fonts.css."
    >
      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-dark-800">Family</h2>
        <p className="font-main text-2xl text-dark-800">Geist — The quick brown fox jumps over the lazy dog</p>
        <TokenLabel name="--font-main" value="'Geist', 'Geist_Fallback'" />
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-dark-800">Weights</h2>
        <div className="flex flex-col gap-3">
          {weights.map(([weight, value, className]) => (
            <div key={weight} className="flex items-baseline justify-between gap-6 border-b border-grey-600 pb-2">
              <p className={`font-main text-xl text-dark-800 ${className}`}>Loio document workspace</p>
              <TokenLabel name={`--font-weight-${weight}`} value={value} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-dark-800">Sizes</h2>
        <div className="flex flex-col gap-5">
          {sizes.map(([className, token, value]) => (
            <div key={className}>
              <p className={`${className} font-medium text-dark-800`}>The quick brown fox jumps over the lazy dog</p>
              <TokenLabel name={`${className} · ${token}`} value={value} />
            </div>
          ))}
        </div>
      </section>
    </FoundationsPage>
  ),
};
