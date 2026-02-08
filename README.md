# TOMI-PHOTO-IDEAS

An interactive photography style guide web application that helps users discover their perfect photo session aesthetic through dynamic styling advice and personalized color palettes.

## Features

- **Vibe Selection**: Choose from 7 distinct style vibes (Urban Chic, Earthy Adventurer, Light & Airy, Timeless Classic, Minimalist Organic, Coastal/Nautical, High-Contrast Editorial)
- **Season Selection**: Select your preferred season (Spring, Summer, Fall, Winter, Year-round)
- **Ethnicity Selector**: Optional personalization to see fashion photography that better represents your demographic
- **Photo Type Selection**: Choose between Single, Couple, or Family photo styles
- **Dynamic Color Palettes**: Get personalized color palettes with hex codes and color names
- **Real Photo Examples**: Integrated Unsplash API to show real-world fashion photography matching your selections
- **Styling Advice**: Receive tailored styling recommendations based on your choices
- **Dark Theme**: Toggle between light and dark modes
- **Lead Capture**: Email capture form for downloading the full style guide PDF
- **Mobile-First Design**: Fully responsive and optimized for all devices

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling
- **Unsplash API** for photo integration
- **CSS Variables** for theming
- **LocalStorage** for caching API responses

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Unsplash API key (free tier available)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tomi-photo-ideas
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Unsplash API Access Key:
   ```
   VITE_UNSPLASH_ACCESS_KEY=your_api_key_here
   ```

   To get an Unsplash API key:
   1. Sign up at [Unsplash Developers](https://unsplash.com/developers)
   2. Create a new application
   3. Copy your Access Key

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

The production build will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
tomi-photo-ideas/
├── src/
│   ├── style-guide/          # Main application
│   │   ├── components/       # React components
│   │   ├── data/            # Type definitions and data
│   │   ├── utils/           # Utility functions (API, logic)
│   │   └── styles/          # Global styles
│   ├── components/          # Legacy calculator component
│   ├── App.tsx             # Root component
│   └── main.tsx            # Entry point
├── public/                 # Static assets
├── .env                    # Environment variables (not committed)
├── .env.example            # Environment variables template
└── package.json            # Dependencies and scripts
```

## Environment Variables

- `VITE_UNSPLASH_ACCESS_KEY`: Your Unsplash API Access Key (required)

## Features in Detail

### Style Guide Logic

The app uses a sophisticated matching system that combines:
- Vibe preferences
- Seasonal considerations
- Photo type (single/couple/family)
- Optional ethnicity selection

Each combination returns:
- A curated color palette (4 colors with names and hex codes)
- Styling advice tailored to the selection
- Real photo examples from Unsplash

### Caching

API responses are cached in localStorage for 24 hours to:
- Reduce API calls (respecting Unsplash free tier limits)
- Improve performance
- Provide offline access to recently viewed results

### Universal Style Rules

Always displayed to help users understand:
- Texture over Patterns
- Coordinate, Don't Match

## Contributing

This is a private project. For questions or suggestions, please contact the project maintainer.

## License

Private project - All rights reserved

## Acknowledgments

- Photos provided by [Unsplash](https://unsplash.com)
- Built with React, TypeScript, and Vite
