import { type PropsWithChildren } from 'react';
import { Button } from '../../atoms';
import { Loader } from 'lucide-react';
import { cn } from '@/lib/utils.ts';
import { cva } from 'class-variance-authority';
import { getBadgeCount } from '@/utils';
import { AmountBadge } from '../amount-badge';

const buttonVariants = cva('w-full max-w-[192px] text-sm focus-visible:ring-0 focus-visible:ring-offset-0', {
  variants: {
    state: {
      default: 'text-dark-500',
      active: 'bg-grey-400 text-dark-800 hover:bg-grey-400',
      secondary: 'text-dark-200 hover:text-dark-800',
    },
  },
  defaultVariants: {
    state: 'default',
  },
});

type Props = PropsWithChildren & {
  notificationsCount?: number;
  loading?: boolean;
  className?: string;
  state?: 'active' | 'secondary' | 'default';
};

export const MenuButton = (props: Props) => {
  const { children, notificationsCount = 0, loading, className, state } = props;

  const _notificationCount = getBadgeCount(notificationsCount);

  return (
    <Button
      rightIcon={!!_notificationCount && <AmountBadge amount={notificationsCount} />}
      variant="ghost"
      className={cn(buttonVariants({ state }), className)}
      tabIndex={-1}
      onMouseDown={(e) => e.preventDefault()}
    >
      <span className="font-regular flex flex-1 items-center gap-1.5">
        {loading && <Loader className="animate-spin" />}
        {children}
      </span>
    </Button>
  );
};
