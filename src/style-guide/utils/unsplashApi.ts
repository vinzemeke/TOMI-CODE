import type { Vibe, Season, PhotoType, Ethnicity } from '../data/types';

interface UnsplashPhoto {
  id: string;
  urls: {
    regular: string;
    small: string;
    thumb: string;
  };
  user: {
    name: string;
    username: string;
    links: {
      html: string;
    };
  };
  links: {
    html: string;
  };
}

interface UnsplashResponse {
  results: UnsplashPhoto[];
  total: number;
}

interface CachedResult {
  photos: UnsplashPhoto[];
  timestamp: number;
}

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
const CACHE_KEY_PREFIX = 'unsplash_cache_';

// Map photo type to search terms
function getPhotoTypeTerm(photoType: PhotoType): string {
  const typeMap: Record<PhotoType, string> = {
    single: 'single person',
    couple: 'couple',
    family: 'family',
  };
  return typeMap[photoType] || 'people';
}

// Map ethnicity to search terms
function getEthnicityTerm(ethnicity: Ethnicity | null): string {
  if (!ethnicity) return '';
  
  const ethnicityMap: Record<Ethnicity, string> = {
    'African/Black': 'african american black',
    'Asian': 'asian',
    'Latino/Hispanic': 'latino hispanic',
    'White/Caucasian': 'caucasian white',
    'Middle Eastern': 'middle eastern',
    'Mixed/Multi-racial': 'mixed race multiracial',
  };
  
  return ethnicityMap[ethnicity] || '';
}

// Map vibe/season combinations to search queries
// Focus on people wearing clothing that matches the palette colors
function getSearchQuery(
  vibe: Vibe,
  season: Season,
  photoType: PhotoType,
  ethnicity: Ethnicity | null
): string {
  const photoTypeTerm = getPhotoTypeTerm(photoType);
  const ethnicityTerm = getEthnicityTerm(ethnicity);
  
  // Build base query
  const baseQueries: Record<string, string> = {
    'Earthy Adventurer Fall':
      'wearing autumn fashion earth tones brown tan clothing portrait',
    'Urban Chic Year-round':
      'wearing urban street style black white gray monochrome clothing portrait',
    'Light & Airy Spring':
      'wearing spring pastel fashion soft colors clothing portrait',
    'Coastal/Nautical Summer':
      'wearing beach fashion navy white nautical clothing portrait',
    'Timeless Classic Winter':
      'wearing winter fashion burgundy gold elegant clothing portrait',
    'Minimalist Organic Year-round':
      'wearing minimalist fashion neutral tones beige clothing portrait',
    'High-Contrast Editorial Year-round':
      'wearing editorial fashion black red contrast clothing portrait',
  };

  const key = `${vibe} ${season}`;
  const baseQuery =
    baseQueries[key] ||
    `wearing ${vibe.toLowerCase()} ${season.toLowerCase()} fashion clothing portrait`;

  // Combine ethnicity + photo type + base query
  if (ethnicityTerm) {
    return `${ethnicityTerm} ${photoTypeTerm} ${baseQuery}`;
  }
  
  return `${photoTypeTerm} ${baseQuery}`;
}

function getCacheKey(
  vibe: Vibe,
  season: Season,
  photoType: PhotoType,
  ethnicity: Ethnicity | null
): string {
  const ethnicityKey = ethnicity ? `_${ethnicity.replace(/\s+/g, '_')}` : '';
  return `${CACHE_KEY_PREFIX}${vibe}_${season}_${photoType}${ethnicityKey}`;
}

function getCachedResult(
  vibe: Vibe,
  season: Season,
  photoType: PhotoType,
  ethnicity: Ethnicity | null
): UnsplashPhoto[] | null {
  try {
    const cacheKey = getCacheKey(vibe, season, photoType, ethnicity);
    const cached = localStorage.getItem(cacheKey);
    if (!cached) return null;

    const parsed: CachedResult = JSON.parse(cached);
    const now = Date.now();

    if (now - parsed.timestamp > CACHE_DURATION) {
      localStorage.removeItem(cacheKey);
      return null;
    }

    return parsed.photos;
  } catch (error) {
    console.error('Error reading cache:', error);
    return null;
  }
}

function setCachedResult(
  vibe: Vibe,
  season: Season,
  photoType: PhotoType,
  ethnicity: Ethnicity | null,
  photos: UnsplashPhoto[]
): void {
  try {
    const cacheKey = getCacheKey(vibe, season, photoType, ethnicity);
    const cacheData: CachedResult = {
      photos,
      timestamp: Date.now(),
    };
    localStorage.setItem(cacheKey, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Error writing cache:', error);
  }
}

export async function searchUnsplashPhotos(
  vibe: Vibe,
  season: Season,
  photoType: PhotoType = 'single',
  ethnicity: Ethnicity | null = null
): Promise<UnsplashPhoto[]> {
  // Check cache first
  const cached = getCachedResult(vibe, season, photoType, ethnicity);
  if (cached && cached.length > 0) {
    return cached;
  }

  const apiKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
  if (!apiKey) {
    console.warn('Unsplash API key not found');
    return [];
  }

  const query = getSearchQuery(vibe, season, photoType, ethnicity);
  const url = new URL('https://api.unsplash.com/search/photos');
  url.searchParams.set('query', query);
  url.searchParams.set('per_page', '2');
  url.searchParams.set('orientation', 'portrait');
  // Add filters to prioritize people/fashion content
  // Note: Unsplash doesn't have explicit filters, but our query terms help

  try {
    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Client-ID ${apiKey}`,
      },
    });

    if (!response.ok) {
      if (response.status === 403) {
        console.warn('Unsplash API rate limit reached');
      }
      return [];
    }

    const data: UnsplashResponse = await response.json();
    const photos = data.results.slice(0, 2); // Limit to 2 photos

    // Cache the results
    if (photos.length > 0) {
      setCachedResult(vibe, season, photoType, ethnicity, photos);
    }

    return photos;
  } catch (error) {
    console.error('Error fetching Unsplash photos:', error);
    return [];
  }
}

export type { UnsplashPhoto };
