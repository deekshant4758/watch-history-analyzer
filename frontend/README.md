# Trakt Analyzer — Frontend

> Next.js 15 · TypeScript · TailwindCSS · Framer Motion · Recharts · Zustand

## Pages
| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/upload` | ZIP upload with animated steps |
| `/result?id=<shareId>` | Full shareable dashboard |
| `/recap?id=<shareId>` | Wrapped-style slideshow |

## Setup
```bash
npm install
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
```

## Design Tokens
- Primary `#ffb4ab` · Secondary `#ddb7ff` · Tertiary `#4cd7f6`
- Fonts: Bebas Neue · Hanken Grotesk · Space Grotesk
- `.glass-panel` `.neon-gradient` `.glow-primary` `.shimmer`
