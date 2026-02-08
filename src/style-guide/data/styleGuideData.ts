import type { Vibe, Season, StyleGuide, UniversalRule, ConversionElements } from './types';

export const VIBE_OPTIONS: Vibe[] = [
  'Urban Chic',
  'Earthy Adventurer',
  'Light & Airy',
  'Timeless Classic',
  'Minimalist Organic',
  'Coastal/Nautical',
  'High-Contrast Editorial',
];

export const SEASON_OPTIONS: Season[] = [
  'Spring',
  'Summer',
  'Fall',
  'Winter',
  'Year-round',
];

export const STYLE_GUIDE_LOGIC: StyleGuide[] = [
  {
    vibe: 'Earthy Adventurer',
    season: 'Fall',
    suggested_palette: ['#8B4513', '#556B2F', '#D2B48C', '#F5F5DC'],
    palette_names: ['Burnt Sienna', 'Deep Olive', 'Tan', 'Cream'],
    styling_advice:
      'Focus on layers. Think knits, scarves, and leather boots. Avoid bright neons that clash with autumn leaves.',
  },
  {
    vibe: 'Urban Chic',
    season: 'Year-round',
    suggested_palette: ['#000000', '#FFFFFF', '#808080', '#E5E4E2'],
    palette_names: ['Pitch Black', 'Crisp White', 'Slate Grey', 'Platinum'],
    styling_advice:
      'High contrast is your friend. Structured jackets and bold accessories work best against city architecture.',
  },
  {
    vibe: 'Light & Airy',
    season: 'Spring',
    suggested_palette: ['#FDFD96', '#FFD1DC', '#B2E2F2', '#F5F5F5'],
    palette_names: ['Soft Primrose', 'Blush Pink', 'Sky Blue', 'Off-White'],
    styling_advice:
      'Opt for lightweight, flowing fabrics like chiffon or linen. Pastel tones work beautifully with blooming florals and soft spring light.',
  },
  {
    vibe: 'Coastal/Nautical',
    season: 'Summer',
    suggested_palette: ['#003366', '#C0C0C0', '#E1C16E', '#FFFFFF'],
    palette_names: ['Deep Navy', 'Silver Sage', 'Champagne Gold', 'Pure White'],
    styling_advice:
      "Perfect for beach or lakeside sessions. Avoid heavy fabrics; go for 'breathable' styles. Gold accents reflect summer sunset light beautifully.",
  },
  {
    vibe: 'Timeless Classic',
    season: 'Winter',
    suggested_palette: ['#4E0707', '#1A2421', '#D4AF37', '#E5E4E2'],
    palette_names: ['Burgundy', 'Forest Pine', 'Antique Gold', 'Pewter'],
    styling_advice:
      "Think 'textures of warmth.' Velvet, wool coats, and heavy knits. These deep jewel tones pop elegantly against snowy or grey winter backdrops.",
  },
  {
    vibe: 'Minimalist Organic',
    season: 'Year-round',
    suggested_palette: ['#D2B48C', '#964B00', '#F5F5DC', '#704214'],
    palette_names: ['Camel', 'Raw Umber', 'Beige', 'Sepia'],
    styling_advice:
      "Commonly used for Newborn or Studio sessions. Focus on 'tone-on-tone' styling to keep the focus entirely on faces.",
  },
  {
    vibe: 'High-Contrast Editorial',
    season: 'Year-round',
    suggested_palette: ['#000000', '#E31B23', '#808080', '#FFFFFF'],
    palette_names: ['True Black', 'Power Red', 'Cool Grey', 'Bright White'],
    styling_advice:
      "Ideal for Corporate Branding. This palette screams confidence. Use the 'Power Red' as a single statement piece.",
  },
];

export const UNIVERSAL_RULES: UniversalRule[] = [
  {
    rule: 'Texture over Patterns',
    description:
      "Lace, knits, and denim add depth. Small patterns can cause digital 'moiré' distortion.",
  },
  {
    rule: "Coordinate, Don't Match",
    description:
      "Avoid everyone wearing the exact same color. Mix tones from the suggested palette instead.",
  },
];

export const CONVERSION_ELEMENTS: ConversionElements = {
  lead_magnet:
    "Enter your email to download our 'Full Seasonal Style Guide' PDF with shopping links.",
  cta_primary: 'Book My Session',
  cta_secondary: 'View Portfolio Gallery',
};
