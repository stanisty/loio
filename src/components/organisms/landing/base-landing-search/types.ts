import type { InputProps } from '@/components/atoms';
import type { ComponentProps, Dispatch, ReactNode, SetStateAction } from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';

export type BaseLandingHeaderSearchContentProps = {
  onClose: () => void;
  value: string;
  setValue: Dispatch<SetStateAction<string>>;
};

export type BaseLandingHeaderSearch = {
  value: string;
  setValue: Dispatch<SetStateAction<string>>;
  content: (props: BaseLandingHeaderSearchContentProps) => ReactNode;
  onSubmit: (value: string) => boolean;
  popoverInputProps?: InputProps;
  popoverContainerStyles?: ComponentProps<'div'>['className'];
  popoverContentProps?: ComponentProps<typeof PopoverPrimitive.Content>;
  contentInputProps?: InputProps;
  sheetTrigger?: 'button' | 'input';
  sheetContainerStyles?: ComponentProps<'div'>['className'];
  onClear?: () => void;
};
