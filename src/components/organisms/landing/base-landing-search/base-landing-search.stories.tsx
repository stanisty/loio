import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { LinkCard } from '@/components/atoms';
import { BaseLandingSearch } from './base-landing-search';

const meta: Meta<typeof BaseLandingSearch> = {
  title: 'Components/Organisms/Landing/BaseLandingSearch',
  component: BaseLandingSearch,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof BaseLandingSearch>;

const SearchDemo = () => {
  const [value, setValue] = useState('');

  return (
    <BaseLandingSearch
      value={value}
      setValue={setValue}
      onSubmit={() => false}
      popoverInputProps={{ placeholder: 'Search templates' }}
      content={() => (
        <div className="w-80">
          <ul className="flex flex-col gap-1">
            {['Lease agreement', 'NDA', 'Offer letter'].map((item) => (
              <LinkCard href="/" onClick={() => undefined} title={item} key={item} />
            ))}
          </ul>
        </div>
      )}
    />
  );
};

export const Basic: Story = {
  render: () => <SearchDemo />,
};
