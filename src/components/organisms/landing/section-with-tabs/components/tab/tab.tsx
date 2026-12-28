import { type ElementType } from 'react';

import { cn } from '@/lib/utils';

type Props = {
  title: string;
  description: string;
  selected?: boolean;
  Icon?: ElementType;
  onClick: () => void;
};

export const Tab = ({ title, description, selected, Icon, onClick }: Props) => (
  <button
    className={cn('flex cursor-pointer gap-5 rounded-md px-5 py-3 text-left transition-colors max-md:px-4', { 'bg-grey-100': selected })}
    onClick={onClick}
  >
    {Icon && (
      <div className="py-1.5">
        <Icon className={cn('size-4 text-dark-400', { 'text-dark-700': selected })} />
      </div>
    )}
    <div className="flex flex-col">
      <p className="text-dark-700 text-xl font-semibold">{title}</p>
      <div className={cn('grid transition-[grid-template-rows,opacity,margin] duration-(--duration-slow) ease-standard', selected ? 'mt-1 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
        <div className="overflow-hidden">
          <p className="font-regular text-dark-400 text-sm">{description}</p>
        </div>
      </div>
    </div>
  </button>
);
