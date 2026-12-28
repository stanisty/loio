import type { CSSProperties } from 'react';

import { resolveSrc, type StaticImageProps } from './next-image-props';

const Image = ({
  src,
  alt = '',
  fill,
  unoptimized,
  quality,
  priority,
  placeholder,
  blurDataURL,
  style,
  width,
  height,
  ...rest
}: StaticImageProps) => {
  void unoptimized;
  void quality;
  void priority;
  void placeholder;
  void blurDataURL;

  const fillStyle: CSSProperties | undefined = fill
    ? { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style }
    : style;

  return <img src={resolveSrc(src)} alt={alt} width={fill ? undefined : width} height={fill ? undefined : height} style={fillStyle} {...rest} />;
};

export default Image;
