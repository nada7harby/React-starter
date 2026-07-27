import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/utils/cn';
import './AppImage.css';

const VARIANT_ASPECT = {
  avatar: '1/1',
  square: '1/1',
  portrait: '3/4',
  landscape: '4/3',
  banner: '21/9',
  video: '16/9',
  logo: undefined,
  original: undefined,
};

/* Smart, layout-shift-safe image. Supports lazy/eager/priority loading,
   skeleton + fallback states, aspect ratio, object-fit/position, rounded
   variants, responsive <picture> sources, caption, and click-to-preview. */
export function AppImage({
  src,
  sources,
  alt = '',
  decorative = false,
  variant = 'original',
  aspectRatio,
  objectFit = 'cover',
  objectPosition = 'center',
  rounded = 'md',
  lazy = true,
  priority = false,
  fallbackSrc,
  caption,
  preview = false,
  width,
  height,
  className,
  onClick,
  ...props
}) {
  const [status, setStatus] = useState('loading');
  const resolvedAspect = aspectRatio ?? VARIANT_ASPECT[variant];
  const usesFallback = status === 'error' && fallbackSrc;
  const finalSrc = usesFallback ? fallbackSrc : src;
  const isClickable = Boolean(onClick || preview);

  const figureStyle = {
    aspectRatio: resolvedAspect,
    width,
    height,
  };

  const resolvedAlt = decorative ? '' : alt;

  const imageProps = {
    loading: priority ? 'eager' : lazy ? 'lazy' : 'eager',
    fetchPriority: priority ? 'high' : 'auto',
    decoding: priority ? 'sync' : 'async',
    onLoad: () => setStatus('loaded'),
    onError: () => setStatus((prev) => (prev === 'error' ? prev : 'error')),
    className: cn('app-image', `app-image--${objectFit}`, className),
    style: { objectPosition },
    ...props,
  };

  const image = sources ? (
    <picture>
      {sources.mobile && <source media="(max-width: 767px)" srcSet={sources.mobile} />}
      {sources.desktop && <source media="(min-width: 768px)" srcSet={sources.desktop} />}
      <img src={sources.desktop ?? src} alt={resolvedAlt} {...imageProps} />
    </picture>
  ) : (
    <img src={finalSrc} alt={resolvedAlt} {...imageProps} />
  );

  return (
    <figure className={cn('app-image-figure', `app-image-figure--rounded-${rounded}`)} style={figureStyle}>
      {status === 'loading' && <Skeleton className="app-image-skeleton" />}

      {isClickable ? (
        <button type="button" className="app-image-trigger" onClick={onClick} aria-label={alt || 'Preview image'}>
          {image}
        </button>
      ) : (
        image
      )}

      {preview && status === 'loaded' && (
        <span className="app-image-preview-hint" aria-hidden="true">
          <ZoomIn size={16} />
        </span>
      )}

      {caption && <figcaption className="app-image-caption">{caption}</figcaption>}
    </figure>
  );
}
