import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tabs } from '@/components/atoms';
import { SubHeaderTabs } from './sub-header-tabs';

const meta: Meta<typeof SubHeaderTabs> = {
  title: 'Components/Organisms/SubHeader',
  component: SubHeaderTabs,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SubHeaderTabs>;

export const Basic: Story = {
  args: {
    tabs: [
      { title: 'All', value: 'all', amount: 12 },
      { title: 'Drafts', value: 'drafts', amount: 3 },
      { title: 'Sent', value: 'sent', hiddenOnMobile: true },
      { title: 'Archived', value: 'archived', disabled: true },
    ],
  },
  render: (args) => (
    <Tabs defaultValue="all">
      <SubHeaderTabs {...args} />
    </Tabs>
  ),
};
