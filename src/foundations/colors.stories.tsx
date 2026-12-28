import type { Meta, StoryObj } from '@storybook/react-vite';

import { colorTokens } from './color-tokens';
import { FoundationsPage, TokenLabel } from './foundations-layout';

const groups = colorTokens.reduce<Record<string, typeof colorTokens>>((acc, token) => {
  const group = token.name.replace(/^color-/, '').split('-')[0] ?? 'other';
  acc[group] ??= [];
  acc[group].push(token);
  return acc;
}, {});

const meta: Meta = {
  title: 'Foundations/Colors',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const Colors: Story = {
  render: () => (
    <FoundationsPage
      title="Colors"
      description="Every color token from src/styles/theme/colors.css. Values are the CSS literals declared on each custom property."
    >
      <div className="flex flex-col gap-10">
        {Object.entries(groups).map(([group, tokens]) => (
          <section key={group}>
            <h2 className="mb-4 text-xl font-semibold capitalize text-dark-800">{group}</h2>
            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1 md:grid-cols-3 xl:grid-cols-4">
              {tokens.map((token) => (
                <div key={token.name} className="rounded-md border border-grey-600 p-3">
                  <div className="h-16 rounded-sm border border-black-50" style={{ background: token.value }} />
                  <TokenLabel name={`--${token.name}`} value={token.value} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </FoundationsPage>
  ),
};
