import type { ComponentProps } from 'react';

type Props = ComponentProps<'button'>;

export const TooltipButton = ({ children, ...rest }: Props) => {
  return (
    <button
      className="py-2 px-3 bg-dark-600 hover:bg-dark-500 active:bg-dark-400 text-white-100 text-xs font-medium rounded-sm cursor-pointer"
      {...rest}
    >
      {children}
    </button>
  );
};
