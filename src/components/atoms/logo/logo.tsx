import { cn } from '@/lib/utils';
import { memo, type ComponentProps } from 'react';
import { Icon, Text } from './components';

type BaseElementProps<T extends object = object> = T & {
  show?: boolean;
};

type Props = Omit<ComponentProps<'div'>, 'children'> & {
  text?: BaseElementProps;
  icon?: BaseElementProps<{ background?: boolean }>;
  inverted?: boolean;
  logoProps?: Pick<ComponentProps<'div'>, 'className'>;
};

export const Logo = memo((props: Props) => {
  const { text = {}, icon = {}, inverted, className, logoProps, ...rest } = props;
  const { show: showText = true } = text;
  const { show: showIcon = true, background: showIconBackground } = icon;

  return (
    <div {...rest} className={cn('flex items-center gap-2', className)}>
      {showIcon && <Icon background={showIconBackground} inverted={inverted} className={logoProps?.className} />}
      {showText && <Text inverted={inverted} />}
    </div>
  );
});
