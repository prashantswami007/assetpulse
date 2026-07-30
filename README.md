# AssetPulse

Digital Asset Performance Management dashboard by L&T CarbonLite Solutions. AssetPulse provides a modular React + TypeScript UI for monitoring equipment health, alerts, maintenance timelines, and fleet analytics.

## Key features
- Dashboard with KPIs, alerts, and trends
- Asset detail view with telemetry, degradation contributors, and maintenance advisor
- Fleet overview and report catalog
- Component-based UI for easy extension and backend integration

## Tech stack
- Vite
- React + TypeScript
- CSS (global) and component-level styling
- Local mock data for telemetry, assets, and alerts

## Repo structure (high level)
- src/
  - components/ — feature and UI components
  - pages/ — route pages
  - data/ — mock data and generators
  - services/, hooks/, lib/, store/, types/ — utilities and app logic
- public/ — static assets
- index.html, vite.config.ts, package.json

## Getting started (local)
Prerequisites: Node.js (16+), npm

Install dependencies:
```bash
npm install
