import Image from 'next/image';

interface Props {
  src: string;          // full Unsplash URL e.g. https://images.unsplash.com/photo-xxx?w=1200&q=80
  alt: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export default function UnsplashImage({
  src, alt, className, priority = false,
  fill, width, height, style,
}: Props) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        priority={priority}
        style={{ objectFit: 'cover', ...style }}
        sizes="(max-width: 768px) 100vw, 50vw"
        unoptimized
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 500}
      className={className}
      priority={priority}
      style={style}
      unoptimized
    />
  );
}
