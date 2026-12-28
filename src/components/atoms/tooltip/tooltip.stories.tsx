import type { Meta } from '@storybook/react-vite';

import { Tooltip } from './tooltip.tsx';
import { TooltipContent, TooltipTrigger } from './components';

const meta: Meta = {
  title: 'Components/Atoms/Tooltip',
  component: Tooltip,
};

export default meta;

export const Basic = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>Hover</TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  ),
};
