import type { ComponentProps } from 'react';

export function Img({ alt = '', draggable = false, ...props }: ComponentProps<'img'>) {
  return <img {...props} alt={alt} draggable={draggable} />;
}
