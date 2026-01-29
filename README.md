# Direct Ad Management - Standalone Application

A complete ad serving and management system for direct ad sales.

## Features

- **Zone Management**: Create and manage ad zones/placements
- **Campaign Management**: Create campaigns with targeting options
- **Advertiser Management**: Manage advertiser accounts
- **Creative Management**: Upload and manage ad creatives (IMAGE, VIDEO, HTML, SCRIPT)
- **Targeting**: Geo, device, day, time, and keyword targeting
- **Analytics**: Track impressions, clicks, and performance
- **Ad Serving**: Real-time ad delivery with tracking

## Tech Stack

### Backend
- Node.js + Express
- Apollo GraphQL
- Prisma ORM
- PostgreSQL
- TypeScript

### Frontend
- React + TypeScript
- Vite
- TailwindCSS
- Apollo Client

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/directads"
PORT=4000
```

Run migrations and start:
```bash
npx prisma migrate deploy
npx prisma generate
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Access

- Frontend: http://localhost:5173
- Backend GraphQL: http://localhost:4000/graphql
- Ad Serving API: http://localhost:4000/api/ads/serve

## Documentation

See EXTRACT_DIRECT_AD_MODULE.md for complete file list and setup instructions.
