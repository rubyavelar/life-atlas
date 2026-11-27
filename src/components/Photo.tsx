import { useState } from 'react';
import { photoById, photoPage, photoUrl, type Photo as PhotoData } from '../data/photos';

/**
 * Wikimedia photo with graceful fallback (offline, blocked or removed file):
 * the gradient + attraction name keep the layout intact.
 */
export function Photo({ photoId, width = 1600, className = '', credit = true, eager = false, fallbackLabel = true }: { photoId?: string; width?: number; className?: string; credit?: boolean; eager?: boolean; fallbackLabel?: boolean }) {
  const photo = photoById(photoId);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (!photo) return <div className={`la-photo la-photo--fallback ${className}`} aria-hidden />;
  return (
    <figure className={`la-photo ${loaded ? 'is-loaded' : ''} ${failed ? 'la-photo--fallback' : ''} ${className}`}>
      {!failed && (
        <img
          src={photoUrl(photo, width)}
          alt={`${photo.attraction} — ${photo.location}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {failed && fallbackLabel && <span className="la-photo__fallback-text">{photo.attraction}<small>Photo unavailable offline</small></span>}
      {credit && <PhotoCredit photo={photo} />}
    </figure>
  );
}

export function PhotoCredit({ photo }: { photo: PhotoData }) {
  return (
    <figcaption className="la-photo__credit">
      {photo.attraction} · Photo: {photo.author} ·{' '}
      <a href={photoPage(photo)} target="_blank" rel="noopener noreferrer">{photo.licenseVerified ? photo.license : 'Wikimedia Commons'}</a>
    </figcaption>
  );
}
