import { useState, useEffect } from 'react';
import type { Vibe, Season, PhotoType, Ethnicity } from '../data/types';
import { searchUnsplashPhotos, type UnsplashPhoto } from '../utils/unsplashApi';
import './PalettePhotos.css';

interface PalettePhotosProps {
  vibe: Vibe;
  season: Season;
  photoType: PhotoType;
  ethnicity: Ethnicity | null;
}

export default function PalettePhotos({
  vibe,
  season,
  photoType,
  ethnicity,
}: PalettePhotosProps) {
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchPhotos() {
      setLoading(true);
      setError(false);

      try {
        const results = await searchUnsplashPhotos(
          vibe,
          season,
          photoType,
          ethnicity
        );
        if (!cancelled) {
          setPhotos(results);
          setLoading(false);
          if (results.length === 0) {
            setError(true);
          }
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Error loading photos:', err);
          setError(true);
          setLoading(false);
        }
      }
    }

    fetchPhotos();

    return () => {
      cancelled = true;
    };
  }, [vibe, season, photoType, ethnicity]);

  if (loading) {
    return (
      <div className="palette-photos">
        <div className="photos-loading">
          <div className="loading-skeleton"></div>
          <div className="loading-skeleton"></div>
        </div>
      </div>
    );
  }

  if (error || photos.length === 0) {
    return null; // Fail silently - don't break the page
  }

  return (
    <div className="palette-photos">
      <div className="photos-grid">
        {photos.map((photo) => (
          <div key={photo.id} className="photo-item">
            <a
              href={photo.links.html}
              target="_blank"
              rel="noopener noreferrer"
              className="photo-link"
              aria-label={`View photo by ${photo.user.name} on Unsplash`}
            >
              <img
                src={photo.urls.small}
                alt={`${vibe} ${season} style inspiration`}
                loading="lazy"
                className="photo-image"
              />
            </a>
            <div className="photo-attribution">
              <a
                href={`${photo.user.links.html}?utm_source=style-guide&utm_medium=referral`}
                target="_blank"
                rel="noopener noreferrer"
                className="attribution-link"
              >
                Photo by {photo.user.name}
              </a>
              {' on '}
              <a
                href="https://unsplash.com/?utm_source=style-guide&utm_medium=referral"
                target="_blank"
                rel="noopener noreferrer"
                className="attribution-link"
              >
                Unsplash
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
