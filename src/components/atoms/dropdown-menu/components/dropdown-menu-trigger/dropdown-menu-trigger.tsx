import { type ComponentProps, type ReactNode } from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils';
import { ChevronMIcon } from '@/icons';
import { useDropdownMenu } from '@/components/atoms/dropdown-menu';
import { tv } from 'tailwind-variants';

type Props = ComponentProps<typeof DropdownMenuPrimitive.Trigger> & {
  mobileChildren?: ReactNode;
  justChildren?: boolean;
};

const dropdownMenuTriggerVariants = tv({
  slots: {
    root: [
      'inline-flex items-center justify-center gap-1.5 h-9 py-2 px-4',
      'text-sm font-medium whitespace-nowrap rounded-md transition-[color,background-color,box-shadow] duration-(--duration-normal) ease-standard outline-none shadow-xs cursor-pointer',
      'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'max-md:size-6 max-md:text-xs',
    ],
    icon: ['size-4'],
  },
  variants: {
    menuVariant: {
      default: {
        root: [
          'bg-grey-200 text-dark-800 hover:bg-grey-300 data-[state=open]:bg-grey-300 disabled:bg-dark-0 disabled:hover:bg-dark-0',
        ],
        icon: ['text-dark-800 fill-dark-800'],
      },
      dark: {
        root: [
          'bg-dark-700 text-content-inverse hover:bg-dark-600 data-[state=open]:bg-dark-600 disabled:bg-dark-0 disabled:hover:bg-dark-0',
        ],
        icon: ['text-content-inverse fill-white'],
      },
      black: {
        root: [
          'bg-dark-800 text-content-inverse hover:bg-dark-700 data-[state=open]:bg-dark-700 disabled:bg-dark-0 disabled:hover:bg-dark-0',
        ],
        icon: ['text-content-inverse fill-white'],
      },
    },
  },
});

export const DropdownMenuTrigger = (props: Props) => {
  const { className, children, mobileChildren, asChild, justChildren, ...rest } = props;

  const { menuVariant } = useDropdownMenu();

  const css = dropdownMenuTriggerVariants({ menuVariant });

  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      className={cn(!asChild && css.root(), className)}
      asChild={asChild}
      {...rest}
    >
      {asChild || justChildren ? (
        children
      ) : (
        <>
          <span className="hidden items-center max-md:flex">{mobileChildren}</span>
          <span className="flex items-center max-md:hidden">
            {children}
            <ChevronMIcon color="currentColor" className={cn(css.icon())} />
          </span>
        </>
      )}
    </DropdownMenuPrimitive.Trigger>
  );
};
