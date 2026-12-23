# QrProduce

**QrProduce** is a full-stack, stateless QR Code Generator SaaS web application. Paste any valid HTTP or HTTPS website URL, customize colors, size, style, margin, and error correction level with live preview, and download crisp **PNG**, **SVG**, or **JPEG** QR codes instantly — with **no database** and **no registration required**.

---

## Project Structure

```text
QrProduce/
├── frontend/
│   ├── app/
│   │   ├── contact/
│   │   ├── privacy/
│   │   ├── terms/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── public/
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## Technology Stack

### Frontend
- **Next.js 15** (App Router) & **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** icons
- **qrcode** (for the live scannable Hero preview card)

### Backend
- **Node.js** & **Express.js**
- **TypeScript**
- **qrcode** (QR matrix generation)
- **sharp** (crisp PNG and JPEG rendering from styled SVG)
- **express-validator** (strict request validation)
- **helmet** (security headers)
- **cors** (configurable allowed origins)
- **express-rate-limit** (API & generation rate limiting)

---

## Features

- Instant URL-to-QR code generation
- Strict HTTP & HTTPS URL validation (client + backend)
- Live customization preview (debounced automatic updates)
- Custom foreground & background color pickers with hex inputs, presets, swap button, and low-contrast scannability warning
- Resolution options: `256 × 256`, `512 × 512`, `1024 × 1024`
- Error correction levels: Low (`L`), Medium (`M`), Quartile (`Q`), High (`H`)
- Quiet zone margin slider (`0–10` modules)
- Module style options: `Square`, `Rounded`, `Dots`
- Downloads in **PNG**, **SVG**, and **JPEG** formats
- Copy original URL, reset customization, and generate another QR without refreshing
- Toast notifications and accessible loading/error states
- Responsive dark SaaS UI optimized for mobile and desktop
- Technical SEO: metadata, canonical URL, Open Graph, Twitter cards, JSON-LD structured data (`WebApplication` + `FAQPage`), `sitemap.xml`, `robots.txt`, favicon, and Google Search Console verification support

---

## Prerequisites

- **Node.js** 20+ (LTS recommended)
- **npm** 10+

---

## Local Development Setup

### 1. Clone and install dependencies

Install backend and frontend dependencies separately:

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure environment variables

**Backend** (`backend/.env`):

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

> Tip: `FRONTEND_URL` supports comma-separated origins (e.g., `https://qrproduce.com,https://www.qrproduce.com`).

**Frontend** (`frontend/.env.local`):

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
```

### 3. Run both servers locally

Terminal 1 (Backend API):

```bash
cd backend
npm run dev
```

The API runs at `http://localhost:5000`.

Terminal 2 (Frontend Next.js app):

```bash
cd frontend
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## API Reference

### `GET /api/health`
Returns backend health status, service name, timestamp, and uptime.

### `POST /api/qr/validate`
Validates a URL before generation.

**Request:**
```json
{
  "url": "https://example.com"
}
```

### `POST /api/qr/generate`
Generates a QR code dynamically and returns it as a base64 data URI.

**Request:**
```json
{
  "url": "https://example.com",
  "size": 512,
  "foregroundColor": "#0F172A",
  "backgroundColor": "#FFFFFF",
  "errorCorrectionLevel": "H",
  "margin": 2,
  "format": "png",
  "style": "square"
}
```

**Response:**
```json
{
  "success": true,
  "message": "QR code generated successfully.",
  "data": {
    "imageData": "data:image/png;base64,...",
    "originalUrl": "https://example.com/",
    "format": "png",
    "mimeType": "image/png",
    "size": 512,
    "foregroundColor": "#0F172A",
    "backgroundColor": "#FFFFFF",
    "errorCorrectionLevel": "H",
    "margin": 2,
    "style": "square"
  }
}
```

---

## Production Build

### Backend
```bash
cd backend
npm run typecheck
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run typecheck
npm run build
npm start
```

---

## Deployment

### Deploy Backend to Render
1. Push this repository to GitHub/GitLab.
2. Create a new **Web Service** on [Render](https://render.com).
3. Configure the service:
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
4. Add environment variables in Render:
   - `PORT`: `5000` (or leave default so Render injects its port)
   - `NODE_ENV`: `production`
   - `FRONTEND_URL`: `https://your-vercel-domain.vercel.app` (include custom domain comma-separated if used)
5. Deploy and verify `https://<your-render-url>/api/health`.

### Deploy Frontend to Vercel
1. Import the repository in [Vercel](https://vercel.com).
2. Configure the project:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Next.js`
   - **Build Command:** `npm run build`
3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_API_URL`: `https://<your-render-url>/api`
   - `NEXT_PUBLIC_SITE_URL`: `https://your-domain.com`
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: *(optional Google Search Console token)*
4. Deploy. Vercel will automatically serve `/sitemap.xml` and `/robots.txt`.
5. Update `FRONTEND_URL` on Render if your production domain changed.

---

## Privacy & Security

- Zero database storage — URLs and generated QR codes are never saved.
- Only `http://` and `https://` URLs with valid hostnames are accepted.
- Protected by Helmet security headers, strict CORS allowlisting, JSON body size limits (`16kb`), and Express rate limiting.
- Centralized error handler prevents internal stack trace leakage in production.
