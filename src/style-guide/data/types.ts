export type Vibe =
  | 'Urban Chic'
  | 'Earthy Adventurer'
  | 'Light & Airy'
  | 'Timeless Classic'
  | 'Minimalist Organic'
  | 'Coastal/Nautical'
  | 'High-Contrast Editorial';

export type Season = 'Spring' | 'Summer' | 'Fall' | 'Winter' | 'Year-round';

export type PhotoType = 'single' | 'couple' | 'family';

export type Ethnicity =
  | 'African/Black'
  | 'Asian'
  | 'Latino/Hispanic'
  | 'White/Caucasian'
  | 'Middle Eastern'
  | 'Mixed/Multi-racial';

export interface StyleGuide {
  vibe: Vibe;
  season: Season;
  suggested_palette: string[];
  palette_names: string[];
  styling_advice: string;
}

export interface UniversalRule {
  rule: string;
  description: string;
}

export interface ConversionElements {
  lead_magnet: string;
  cta_primary: string;
  cta_secondary: string;
}
