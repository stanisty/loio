import { ArrowIcon } from '@/icons';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type Props = {
  title: string;
  onGoBack: () => void;
  className?: string;
  rightChild?: ReactNode;
};

export const NavigationBar = ({ title, onGoBack, className, rightChild }: Props) => {
  return (
    <div className={cn("flex px-4 py-2 justify-between items-center", className)}>
      <div className="flex gap-2 items-center">
        <button className="p-2 cursor-pointer" onClick={onGoBack}>
          <ArrowIcon className="text-dark-800 size-4" />
        </button>
        <p className="text-dark-800 text-base font-medium">{title}</p>
      </div>
      {rightChild}
    </div>
  );
};
