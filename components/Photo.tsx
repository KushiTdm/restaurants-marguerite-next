import React from 'react';
import { GRAIN } from '@/lib/tokens';

interface PhotoProps {
  from: string;
  to: string;
  caption?: string;
  tag?: string;
  src?: string;
  alt?: string;
  objectPosition?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export default function Photo({
  from,
  to,
  caption,
  tag = 'visuel',
  src,
  alt,
  objectPosition = 'center',
  children,
  style,
}: PhotoProps) {
  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(150deg, ${from}, ${to})`,
        ...style,
      }}
    >
      {src && (
        <img
          src={src}
          alt={alt ?? caption ?? tag}
          loading="lazy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            display: 'block',
          }}
        />
      )}
      {!src && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: GRAIN,
            backgroundSize: '160px',
            mixBlendMode: 'soft-light',
            opacity: 0.55,
          }}
        />
      )}
      {src && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,.35) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          top: 14,
          right: 16,
          fontSize: 10,
          letterSpacing: '.18em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,.85)',
          textShadow: src ? '0 1px 4px rgba(0,0,0,.4)' : 'none',
          zIndex: 2,
        }}
      >
        ✶ {tag}
      </div>
      {caption && (
        <div
          style={{
            position: 'absolute',
            left: 18,
            bottom: 16,
            fontSize: 13,
            fontStyle: 'italic',
            color: 'rgba(255,255,255,.95)',
            textShadow: '0 1px 8px rgba(0,0,0,.45)',
            zIndex: 2,
          }}
        >
          {caption}
        </div>
      )}
      {children}
    </div>
  );
}
