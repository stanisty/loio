import { cn } from '@/lib/utils';
import { useId, type ComponentProps } from 'react';
import { textareaVariants } from './styles';

type Props = ComponentProps<'textarea'> & {
  color?: 'grey' | 'default';
  error?: string;
  label?: string;
  wrapperClassName?: string;
};

export const Textarea = ({ className, color, error, label, wrapperClassName, ...props }: Props) => {
  const id = useId();

  return (
    <div className={cn(wrapperClassName, 'relative')}>
      {label && (
        <label htmlFor={id} className="text-dark-400 absolute top-3 z-50 pl-4 text-xs">
          {label}
        </label>
      )}
      <textarea
        aria-invalid={!!error}
        data-slot="textarea"
        className={cn(textareaVariants({ color }), label && 'pt-7', className)}
        {...props}
      />
      {error && (
        <label htmlFor={id} className="text-system-error mt-1 text-xs" id={`${id}-error`}>
          {error}
        </label>
      )}
    </div>
  );
};
