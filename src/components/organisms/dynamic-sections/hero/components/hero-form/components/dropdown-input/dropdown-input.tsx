import { type ReactNode } from 'react';

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/atoms';

import { type HeroFormFieldOption } from '../../types';

type Props = {
  trigger: ReactNode | ReactNode[];
  options: HeroFormFieldOption[];
  onClick: (value: string) => void;
};

export const DropdownInput = ({ trigger, options, onClick }: Props) => {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent sideOffset={0} className="w-[var(--radix-dropdown-menu-trigger-width)]">
        {options.map(({ id, option }) => (
          <DropdownMenuItem key={id} onClick={() => onClick(option)}>
            {option}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
