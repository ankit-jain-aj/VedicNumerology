# Vedic Numerology

Full-stack web application for Vedic Numerology calculations including Birth Number, Mahadasha, Antardasha, Pratyantardasha, and Vedic Grid with PDF export.

## Tech Stack

- **Frontend**: React (clean component structure)
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **PDF**: Server-side PDFKit export

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL (optional - app runs without DB for calculations)

### Installation

```bash
npm run install:all
```

### Development

**Terminal 1 – API server:**
```bash
npm run server
```
Runs on http://localhost:5000

**Terminal 2 – React client:**
```bash
npm run client
```
Opens http://localhost:3000 (proxies API to backend)

### Production Build

```bash
npm run build
npm start
```

### Deploy to Google Cloud Run

See [DEPLOY.md](DEPLOY.md) for full instructions. Quick deploy:

```bash
gcloud run deploy vedic-numerology --source . --region us-central1 --allow-unauthenticated
```

### PostgreSQL Setup (Optional)

1. Create database:
```bash
psql -U postgres -f scripts/init-db.sql
```

2. Set connection string:
```bash
# Windows PowerShell
$env:DATABASE_URL="postgresql://user:password@localhost:5432/vedic_numerology"

# Or create server/.env
DATABASE_URL=postgresql://localhost:5432/vedic_numerology
```

## Features

- **Birth Number**: Vedic reduction of day of birth
- **Mahadasha**: Starts from Birth Number, numeric sequence, duration = number years
- **Antardasha**: Year-wise formula with weekday of previous birthday
- **Pratyantardasha**: 365-day cycle from previous birthday
- **Vedic Grid**: 3-1-9 / 6-7-5 / 2-8-4 layout, base + Pratyantardasha
- **Current Dasha**: Highlights current Mahadasha, Antardasha, Pratyantardasha
- **PDF Export**: Full report download

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/calculate | Compute full report |
| POST | /api/export-pdf | Generate PDF |

Request body: `{ "dateOfBirth": "DD/MM/YYYY", "asOfDate": "DD/MM/YYYY" }`
