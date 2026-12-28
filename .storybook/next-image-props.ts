import type { ImgHTMLAttributes } from 'react';

export type StaticImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string | { src: string };
  fill?: boolean;
  unoptimized?: boolean;
  quality?: number;
  priority?: boolean;
  placeholder?: string;
  blurDataURL?: string;
};

export const resolveSrc = (src: StaticImageProps['src']) => (typeof src === 'string' ? src : src.src);

export const getImageProps = (props: StaticImageProps) => {
  const src = resolveSrc(props.src);

  return {
    props: {
      ...props,
      src,
      srcSet: src,
    },
  };
};
