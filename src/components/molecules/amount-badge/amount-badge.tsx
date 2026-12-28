import { Badge } from '@/components/atoms';
import { cn } from '@/lib/utils';
import { getBadgeCount } from '@/utils';

interface Props {
  amount: number;
  className?: string;
}

export const AmountBadge = (props: Props) => {
  const { amount, className } = props;

  const _amount = getBadgeCount(amount);

  return (
    <Badge variant="orange" rounding="full" px="none" className={cn('h-4 min-w-4', amount > 9 && 'px-1', className)}>
      <span className="text-center text-xs">{_amount}</span>
    </Badge>
  );
};
