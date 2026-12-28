import type { Meta, StoryObj } from '@storybook/react-vite';

import { colorTokens } from './color-tokens';
import { FoundationsPage, TokenLabel } from './foundations-layout';
import { semanticTokens } from './semantic-tokens';

const groups = colorTokens.reduce<Record<string, typeof colorTokens>>((acc, token) => {
  const group = token.name.replace(/^color-/, '').split('-')[0] ?? 'other';
  acc[group] ??= [];
  acc[group].push(token);
  return acc;
}, {});

const semanticGroups = semanticTokens.reduce<Record<string, typeof semanticTokens>>((acc, token) => {
  acc[token.group] ??= [];
  acc[token.group].push(token);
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
      description="Semantic aliases sit on top of the primitive palette. Components should prefer surface, content, action, border, focus, and status tokens. Primitive tokens remain available for backward compatibility."
    >
      <div className="flex flex-col gap-12">
        <section>
          <h2 className="mb-2 text-xl font-semibold text-content-primary">Semantic tokens</h2>
          <p className="mb-6 max-w-3xl text-sm text-content-secondary">
            Declared in <code>src/styles/theme/semantic.css</code> as CSS variables that reference primitives in{' '}
            <code>colors.css</code>. Names are ready for DTCG / Figma Variables mapping.
          </p>
          <div className="flex flex-col gap-8">
            {Object.entries(semanticGroups).map(([group, tokens]) => (
              <div key={group}>
                <h3 className="mb-3 text-sm font-medium text-content-secondary">{group}</h3>
                <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1 md:grid-cols-3 xl:grid-cols-4">
                  {tokens.map((token) => (
                    <div key={token.name} className="rounded-md border border-border-default p-3">
                      <div
                        className="h-16 rounded-sm border border-black-50"
                        style={{ background: `var(--${token.name})` }}
                      />
                      <TokenLabel name={`--${token.name}`} value={`var(--${token.alias})`} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-content-primary">Primitive palette</h2>
          <p className="mb-6 max-w-3xl text-sm text-content-secondary">
            Every color token from <code>src/styles/theme/colors.css</code>. Values are the CSS literals declared on each
            custom property.
          </p>
          <div className="flex flex-col gap-10">
            {Object.entries(groups).map(([group, tokens]) => (
              <section key={group}>
                <h3 className="mb-4 text-xl font-semibold capitalize text-content-primary">{group}</h3>
                <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1 md:grid-cols-3 xl:grid-cols-4">
                  {tokens.map((token) => (
                    <div key={token.name} className="rounded-md border border-border-default p-3">
                      <div className="h-16 rounded-sm border border-black-50" style={{ background: token.value }} />
                      <TokenLabel name={`--${token.name}`} value={token.value} />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </div>
    </FoundationsPage>
  ),
};
