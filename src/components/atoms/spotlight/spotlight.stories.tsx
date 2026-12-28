import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';

import { Button } from '../button';
import { Spotlight } from './spotlight';

const meta: Meta<typeof Spotlight> = {
  title: 'Components/Atoms/Spotlight',
  component: Spotlight,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Spotlight>;

const SpotlightDemo = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  const row = (
    <div className="flex items-center justify-between rounded-md border border-grey-600 bg-surface-default px-4 py-3">
      <span className="text-sm font-medium text-dark-800">Lease agreement</span>
      <Button size="sm" variant="outline">
        Open
      </Button>
    </div>
  );

  return (
    <div className="w-96 p-6">
      <Spotlight open={open} onClose={() => setOpen(false)} clone={row}>
        {row}
      </Spotlight>
    </div>
  );
};

export const Basic: Story = {
  render: () => <SpotlightDemo />,
};
