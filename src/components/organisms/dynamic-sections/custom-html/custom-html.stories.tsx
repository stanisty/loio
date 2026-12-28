import type { Meta, StoryObj } from '@storybook/react-vite';

import { CustomHtml } from './custom-html';

const meta: Meta<typeof CustomHtml> = {
  title: 'Components/Organisms/Dynamic Sections/CustomHtml',
  component: CustomHtml,
  tags: ['autodocs'],
  argTypes: {
    html: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof CustomHtml>;

export const Basic: Story = {
  args: {
    html: '<style>p{font-family:Geist,sans-serif;color:#0a0a0a;margin:0}</style><p>Custom HTML rendered in a shadow root.</p>',
  },
};
