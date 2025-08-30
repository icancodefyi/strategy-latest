'use client';

import Image from 'next/image';

interface TopperImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function TopperImage({ src, alt, className = '' }: TopperImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      width={200}
      height={200}
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.src = '/default-avatar.svg';
      }}
    />
  );
}
