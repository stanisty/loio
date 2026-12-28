import type { Meta, StoryObj } from '@storybook/react-vite';

import { ScrollArea } from './scroll-area';

const meta: Meta<typeof ScrollArea> = {
  title: 'Components/Atoms/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ScrollArea>;

export const Basic: Story = {
  render: () => (
    <ScrollArea className="h-48 w-72 rounded-md border border-grey-600 p-4">
      <div className="flex flex-col gap-3">
        {Array.from({ length: 16 }, (_, index) => (
          <p key={index} className="text-sm text-dark-700">
            Document clause {index + 1}
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
};
