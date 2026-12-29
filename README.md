# Bazaarly — Local Classifieds Marketplace

An OLX-style classifieds marketplace prototype built with semantic HTML, Vanilla CSS, Vanilla JS, and a zero-dependency Node.js server ready for single-service deployment on **Render** or **Railway**.

## What's Included

- **Browse & Search**: 9 realistic listings across Cars, Bikes, Mobiles, Electronics, Furniture, Properties, Jobs, and Services.
- **Smart Filters & Sorting**: Filter by city (8 Indian cities), category, keyword search, price range, condition, and sort order.
- **Post & Edit Ads (`+ Sell`)**: Upload up to 4 photos (auto-compressed client-side), set price/billing/negotiable status, edit details, mark as sold, or delete.
- **Saved Ads & My Ads**: Shortlist favorites and manage your posted listings.
- **Buyer–Seller Chat**: Interactive message thread inside every listing modal (with demo auto-replies and a dedicated **Chats** inbox).
- **Direct Links**: Every listing updates the URL hash (`#ad=<id>`) so you can copy and share direct links.
- **Persistence**: Uses browser `localStorage` for this prototype stage (with a **Reset demo data** button in the footer).

## Run Locally

```bash
npm start
# Opens on http://localhost:3000
```

Or with Docker:

```bash
docker build -t bazaarly .
docker run -p 3000:3000 bazaarly
```

## Deploy to GitHub Pages (Included)

This repo includes `.github/workflows/pages.yml`, which automatically deploys `./public` to GitHub Pages on every push to `main`:

1. Open your GitHub repository → **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Your live site publishes at `https://<your-username>.github.io/<repo-name>/`.

## Deploy to Render (Free Starter Tier)

1. Push this `bazaarly/` folder to a GitHub repository.
2. Sign in at [render.com](https://render.com) → **New** → **Blueprint** (or **Web Service**).
3. Select your GitHub repo — Render automatically detects `render.yaml` and `Dockerfile` (Singapore region, `/health` check).
4. Click **Deploy**. You'll get a live HTTPS URL like `https://bazaarly-marketplace.onrender.com`.

## Deploy to Railway

1. Push this `bazaarly/` folder to a GitHub repository.
2. Sign in at [railway.com](https://railway.com) → **New Project** → **Deploy from GitHub repo**.
3. Select your repo — Railway automatically uses `railway.json` and `Dockerfile`.
4. Under **Settings → Networking**, click **Generate Domain** to get a live HTTPS URL.

## Next Step: Upgrade to Full-Stack Production

When you're ready to share listings across all real users:
1. Add a PostgreSQL database (included on Render/Railway) and replace `localStorage` calls in `public/app.js` with REST endpoints in `server.js` (or Express/Fastify).
2. Add user auth (email magic link or phone OTP).
3. Store uploaded images in object storage (Cloudflare R2, S3, or Cloudinary) instead of browser data URLs.
