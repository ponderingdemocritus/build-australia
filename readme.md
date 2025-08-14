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

- **React 18** + **TypeScript**
- **Vite** for build tooling
- **React Router** for navigation
- **CSS Grid** for responsive layouts
- Clean, semantic HTML with no external dependencies

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout.tsx      # Site header/footer
│   └── MetricCard.tsx  # KPI display cards
├── pages/              # Route components
│   ├── Home.tsx        # Main dashboard
│   ├── About.tsx       # About page
│   ├── Projects.tsx    # Coming soon page
│   ├── Essays.tsx      # Coming soon page
│   └── Newsletter.tsx  # Newsletter signup
├── data/
│   └── metrics.ts      # KPI definitions
└── index.css           # Global styles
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

1. Update `src/data/metrics.ts` with real data
2. Add actual source URLs
3. Update trend indicators
4. Consider adding historical context and expert quotes

## Deployment

The site is deployed via **Cloudflare Pages** with automatic deployments from the main branch:

- **Live URL**: https://build-australia.pages.dev/
- **Auto-deploy**: Pushes to `master` trigger automatic builds
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Custom domain**: Coming soon

## Contributing

This is a pre-launch project. Contributions welcome once live data integration begins.

## License

MIT
