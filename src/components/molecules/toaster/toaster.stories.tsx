import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toaster } from './toaster';
import { Button } from '@/components/atoms';
import { toast } from '@/utils';

const meta: Meta = {
  title: 'Components/Molecules/Toaster',
  component: Toaster,
};

export default meta;

export const Basic: StoryObj = {
  render: () => (
    <div className="m-4" style={{ display: 'flex', gap: '8px' }}>
      <Button onClick={() => toast.success('Success', { description: 'Your changes have been saved.' })}>
        Success
      </Button>
      <Button onClick={() => toast.info('Info', { description: 'Your session will expire in 5 minutes.' })}>
        Info
      </Button>
      <Button onClick={() => toast.warning('Warning', { description: 'This action cannot be undone.' })}>
        Warning
      </Button>
      <Button
        onClick={() =>
          toast.error('Title Text', {
            description: 'This is a toast description.',
            action: { label: 'Retry', onClick: () => {} },
          })
        }
      >
        Error
      </Button>
      <Toaster />
    </div>
  ),
};
