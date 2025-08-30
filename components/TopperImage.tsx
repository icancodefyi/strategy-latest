'use client';

interface TopperImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function TopperImage({ src, alt, className = '' }: TopperImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.src = '/default-avatar.svg';
      }}
    />
  );
}
