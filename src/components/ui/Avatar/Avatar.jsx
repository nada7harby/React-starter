import { useState } from 'react';
import { cn } from '@/utils/cn';
import './Avatar.css';

function initialsFrom(name) {
  if (!name) return '';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function Avatar({ src, alt = '', name, size = 'md', className }) {
  const [errored, setErrored] = useState(false);
  const showImage = src && !errored;

  return (
    <span className={cn('avatar', `avatar--${size}`, className)}>
      {showImage ? (
        <img src={src} alt={alt} onError={() => setErrored(true)} />
      ) : (
        <span className="avatar-fallback" aria-hidden={Boolean(alt)}>
          {initialsFrom(name) || alt.slice(0, 2)}
        </span>
      )}
    </span>
  );
}
