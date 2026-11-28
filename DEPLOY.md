# Deploy to Google Cloud Run

This guide walks you through deploying the Vedic Numerology app to Google Cloud Run so you can access it from any device.

## Prerequisites

- [Google Cloud account](https://console.cloud.google.com)
- [gcloud CLI](https://cloud.google.com/sdk/docs/install) installed and authenticated
- Docker (optional; Cloud Build can build for you)

## Step 1: Set up Google Cloud

1. Open [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or select existing): **Create Project** → name it (e.g. `vedic-numerology`)
3. Note your **Project ID**

## Step 2: Enable required APIs

```powershell
gcloud config set project YOUR_PROJECT_ID
gcloud services enable cloudbuild.googleapis.com run.googleapis.com containerregistry.googleapis.com
```

Replace `YOUR_PROJECT_ID` with your actual project ID.

## Step 3: Deploy

### Option A: Deploy from your machine (recommended)

From the project root:

```powershell
cd "c:\Users\ankit\OneDrive\STUDY\APPS\VedicNumerology"

# Build and push the image, then deploy
gcloud run deploy vedic-numerology --source . --region asia-south1 --allow-unauthenticated
```

- `--source .` builds from the Dockerfile in the current folder
- `--allow-unauthenticated` lets anyone access the app (no login)

Region is set to **asia-south1** (Mumbai, India) for lower latency in India.

### Option B: Deploy using Cloud Build config

```powershell
gcloud builds submit --config cloudbuild.yaml
```

This uses the `cloudbuild.yaml` file to build and deploy.

## Step 4: Get your URL

After deployment, you’ll see output like:

```
Service [vedic-numerology] revision [...] has been deployed and is serving 100 percent of traffic.
Service URL: https://vedic-numerology-xxxxx-uc.a.run.app
```

Use this URL on any device (phone, tablet, other computers).

## Updating the app

After making changes:

```powershell
git add .
git commit -m "Your changes"
git push

# Redeploy
gcloud run deploy vedic-numerology --source . --region asia-south1 --allow-unauthenticated
```

## Optional: Connect to GitHub for automatic deploys

1. In Cloud Console: **Cloud Build** → **Triggers**
2. **Create Trigger** → Connect your GitHub repo
3. Choose the branch (e.g. `main`) and set the build config to `cloudbuild.yaml`
4. New pushes to that branch will trigger a new deployment

## Troubleshooting

- **Port**: Cloud Run expects the app to listen on `PORT` (default 8080). The server is already configured for this.
- **Cold starts**: The first request after inactivity may take a few seconds.
- **Region**: Deployment uses asia-south1 (Mumbai, India).

---

# Static hosting (GitHub Pages, Vercel, or your own website)

All calculations (and PDF export) run in the browser (`client/src/engine/`), so no backend is needed.

- **GitHub Pages:** in the repo go to **Settings → Pages → Source: GitHub Actions**. Every push to `main` runs `.github/workflows/deploy-pages.yml` and publishes to `https://<user>.github.io/VedicNumerology/`.
- **Vercel:** `vercel.json` builds the client and serves `client/build`.
- **Your website:** run `npm run build` and upload the contents of `client/build/` to any folder (asset paths are relative), or embed the hosted page with an `<iframe>`.

Note: `client/src/engine/` is an ES-module copy of `server/src/utils` + `server/src/services`. If you change a formula, change it in both places (or drop the server if you no longer use Cloud Run).
