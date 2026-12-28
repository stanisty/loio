import { TabsList, TabsTrigger } from '../../atoms';
import { cn } from '@/lib/utils';
import type { SubHeaderTabItem } from '@/types';
import { AmountBadge } from '@/components/molecules';

interface Props {
  tabs: SubHeaderTabItem[];
  className?: string;
}

export const SubHeaderTabs = ({ tabs, className }: Props) => {
  return (
    <TabsList className={cn('max-md:w-full max-md:p-1', className)}>
      {tabs.map(({ title, value, disabled, amount, hiddenOnMobile }) => (
        <TabsTrigger
          className={cn('max-md:h-7 max-md:flex-1', hiddenOnMobile && 'max-md:hidden')}
          key={value}
          value={value}
          disabled={disabled}
        >
          {title}
          {!!amount && <AmountBadge amount={amount} />}
        </TabsTrigger>
      ))}
    </TabsList>
  );
};
