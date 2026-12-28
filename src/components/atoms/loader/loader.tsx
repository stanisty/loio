import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils.ts';

import { type LoaderVariants, loaderVariants } from '@/components/atoms/loader';

type Props = {
  size?: LoaderVariants['size'];
  color?: LoaderVariants['color'];
  className?: string;
};

export const Loader = ({ size, color, className }: Props) => {
  return <Loader2 className={cn(loaderVariants({ size, color }), className)} />;
};
