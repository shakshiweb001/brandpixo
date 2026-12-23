import React from 'react';
import { photos, photoUrl } from '../data/photos';

// Responsive photo from src/data/photos.js. `width` and `height` set the crop and the largest size
// offered; smaller copies are listed so phones download less. Pass alt="" when it is decorative.
export default function Photo({ name, width, height, sizes, alt, priority = false }) {
  const { id, alt: defaultAlt } = photos[name];
  const widths = [0.3, 0.5, 0.75, 1].map((scale) => Math.round(width * scale));
  const url = (value) => photoUrl(id, value, Math.round((value * height) / width));

  return (
    <img
      src={url(widths[2])}
      srcSet={widths.map((value) => `${url(value)} ${value}w`).join(', ')}
      sizes={sizes}
      alt={alt ?? defaultAlt}
      width={width}
      height={height}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' } : { loading: 'lazy' })}
    />
  );
}
