import { DropdownMenuItem } from '@/components/atoms';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownLinkItemProps } from '@/components';
import { cn } from '@/lib/utils';

export const ResponsiveDropdownLinkItem = (props: ResponsiveDropdownLinkItemProps) => {
  const { children, href, target, disabled = false, variant = 'default', inset, className, onClick, ...rest } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return (
      <a
        href={href}
        target={target}
        className={cn([
          'font-main flex w-full items-center gap-3 rounded-md px-2 py-3 text-left text-sm font-medium focus-visible:outline-none color-inherit!',
          disabled ? 'cursor-not-allowed opacity-50' : 'hover:bg-grey-200 active:bg-grey-300',
          variant === 'destructive' && 'text-red-600',
          className,
        ])}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClick?.(e as unknown as Event);
        }}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <DropdownMenuItem
      asChild
      disabled={disabled}
      variant={variant}
      inset={inset}
      className={className}
      onSelect={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.(e);
      }}
      {...rest}
    >
      <a
        href={href}
        target={target}>
        {children}
      </a>
    </DropdownMenuItem>
  );
};
