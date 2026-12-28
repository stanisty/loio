import type { Meta, StoryObj } from '@storybook/react-vite';

import { FoundationsPage, TokenLabel } from './foundations-layout';

const blurs = [
  ['xs', '4px'],
  ['sm', '8px'],
  ['md', '12px'],
  ['lg', '16px'],
  ['xl', '24px'],
  ['2xl', '40px'],
  ['3xl', '64px'],
] as const;

const sizes = [
  ['--sidebar', '15rem'],
  ['--vvh', '100svh'],
  ['--kb-safe-area', '0px'],
] as const;

const containers = [
  ['container-3xs', '64rem'],
  ['container-2xs', '72rem'],
  ['container-xs', '80rem'],
  ['container-sm', '96rem'],
  ['container-md', '112rem'],
  ['container-lg', '128rem'],
  ['container-2xl', '168rem'],
  ['container-3xl', '192rem'],
  ['container-4xs', '224rem'],
  ['container-5xl', '256rem'],
  ['container-6xl', '288rem'],
  ['container-7xl', '320rem'],
] as const;

const meta: Meta = {
  title: 'Foundations/Blurs & Sizes',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const BlursAndSizes: Story = {
  render: () => (
    <FoundationsPage
      title="Blurs & Sizes"
      description="Blur tokens from src/styles/theme/blurs.css, size variables from sizes.css, and container widths from containers.css."
    >
      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-dark-800">Blurs</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {blurs.map(([name, value]) => (
            <div key={name}>
              <div className="relative h-24 overflow-hidden rounded-md bg-paper-200">
                <div className="absolute inset-3 rounded-sm bg-celtic-blue-100" />
                <div className="absolute inset-0 bg-white-500" style={{ backdropFilter: `blur(${value})` }} />
              </div>
              <TokenLabel name={`--blur-${name}`} value={value} />
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-dark-800">Sizes</h2>
        <div className="flex flex-col gap-3">
          {sizes.map(([name, value]) => (
            <div key={name} className="rounded-md border border-grey-600 px-4 py-3">
              <TokenLabel name={name} value={value} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-dark-800">Containers</h2>
        <div className="flex flex-col gap-3">
          {containers.map(([name, value]) => (
            <div key={name} className="rounded-md border border-grey-600 px-4 py-3">
              <TokenLabel name={`.${name}`} value={value} />
            </div>
          ))}
        </div>
      </section>
    </FoundationsPage>
  ),
};
