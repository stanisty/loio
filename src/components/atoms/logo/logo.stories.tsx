import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './logo';

const meta: Meta<typeof Logo> = {
  title: 'Components/Atoms/Logo',
  component: Logo,
};

export default meta;

export const Basic: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-4 p-4">
        <Logo icon={{ background: true }} />
        <Logo />
        <Logo icon={{ show: false }} />
        <Logo icon={{ background: true }} text={{ show: false }} />
        <Logo text={{ show: false }} />
      </div>
      <div className="flex items-center gap-4 bg-dark-800 p-4">
        <Logo inverted icon={{ background: true }} />
        <Logo inverted />
        <Logo inverted icon={{ show: false }} />
        <Logo inverted icon={{ background: true }} text={{ show: false }} />
        <Logo inverted text={{ show: false }} />
      </div>
    </div>
  ),
};
