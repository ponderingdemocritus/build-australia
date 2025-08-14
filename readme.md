# Build Australia

A pre-launch website tracking key performance indicators for Australia's progress across energy, housing, productivity, and innovation.

**🌐 Live Site**: https://build-australia.pages.dev/ (custom domain coming later)

## Overview

Build Australia provides data-driven insights on the metrics that matter most for Australia's future. Currently in pre-launch mode with coming soon indicators for all KPIs.

## Features

- **9 Key Metrics**: Tracking energy costs, renewable energy, housing affordability, productivity, GDP per capita, R&D investment, business confidence, infrastructure workforce, and current account balance
- **Clean Design**: Inspired by buildcanada.com with responsive grid layout
- **Newsletter Signup**: Monthly updates and analysis
- **Pre-launch Ready**: All metrics show "Coming Soon" status

## Tech Stack

### Client (Frontend)

- **React 18** + **TypeScript**
- **Vite** for build tooling
- **TanStack Router** for navigation
- **TanStack Query** for data fetching
- **Tailwind CSS** + **shadcn/ui** for styling
- **CSS Grid** for responsive layouts

### Server (Backend)

- **Bun** runtime for data scraping and processing

## Development

### Client Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

### Server Setup

```bash
# Navigate to server directory
cd server

# Install dependencies (if any)
bun install

# Run the scraper
bun run index.ts
```

## Project Structure

```
build-australia/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Header.tsx    # Site header
│   │   │   ├── MetricCard.tsx # KPI display cards
│   │   │   └── ui/          # shadcn/ui components
│   │   ├── routes/          # TanStack Router pages
│   │   │   ├── home.tsx     # Main dashboard
│   │   │   ├── about.tsx    # About page
│   │   │   ├── projects.tsx # Coming soon page
│   │   │   ├── essays.tsx   # Coming soon page
│   │   │   └── newsletter.tsx # Newsletter signup
│   │   ├── data/
│   │   │   └── metrics.ts   # KPI definitions
│   │   ├── integrations/    # Third-party integrations
│   │   │   └── tanstack-query/
│   │   ├── router.tsx       # Route configuration
│   │   └── styles.css       # Global styles with Tailwind
│   ├── package.json
│   └── vite.config.ts
└── server/                   # Backend Bun application
    └── readme.md            # Server documentation
```

## Metrics Tracked

1. **Residential Electricity Prices** (c/kWh)
2. **Renewable Energy Share** (%)
3. **Housing Affordability Ratio** (ratio)
4. **Labour Productivity Growth** (% quarterly)
5. **GDP per Capita** (USD)
6. **R&D Investment Intensity** (% of GDP)
7. **Business Confidence** (index points)
8. **Infrastructure Worker Shortage** (thousand workers)
9. **Current Account Balance** (% of GDP)

## Launch Preparation

All metrics currently show "Coming Soon" status. To go live:

1. Update `client/src/data/metrics.ts` with real data
2. Configure the server scraper to fetch live data
3. Add actual source URLs
4. Update trend indicators
5. Consider adding historical context and expert quotes

## Deployment

The site is deployed via **Cloudflare Pages** with automatic deployments from the main branch:

- **Live URL**: https://build-australia.pages.dev/
- **Auto-deploy**: Pushes to `master` trigger automatic builds
- **Build command**: `cd client && pnpm install && pnpm run build`
- **Output directory**: `client/dist`
- **Custom domain**: Coming soon

## Contributing

This is a pre-launch project. Contributions welcome once live data integration begins.

## License

MIT
