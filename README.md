# ConcallIQ — Deployment Guide for Netlify

## What's in this folder

```
concalliq/
├── src/
│   ├── App.jsx          ← The full UI
│   └── main.jsx         ← React entry point
├── netlify/
│   └── functions/
│       └── analyse.js   ← Secure API proxy (hides your API key)
├── index.html
├── package.json
├── vite.config.js
└── netlify.toml         ← Tells Netlify how to build
```

---

## Step-by-step Netlify Deployment

### Step 1 — Get your Anthropic API Key
1. Go to https://console.anthropic.com
2. Sign up / Log in
3. Go to **API Keys** → click **Create Key**
4. Copy the key (starts with `sk-ant-...`) — save it somewhere safe

### Step 2 — Put this folder on GitHub
1. Go to https://github.com and sign up (free)
2. Click **+** → **New repository** → name it `concalliq` → click **Create**
3. Download GitHub Desktop from https://desktop.github.com
4. Open GitHub Desktop → **Add Existing Repository** → select this folder
5. Click **Publish repository**

### Step 3 — Deploy on Netlify
1. Go to https://netlify.com → Sign up with your GitHub account
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub** → select `concalliq`
4. Build settings will be auto-detected. Confirm:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy site**

### Step 4 — Add your API Key (IMPORTANT)
1. In Netlify, go to **Site configuration** → **Environment variables**
2. Click **Add a variable**
3. Key: `ANTHROPIC_API_KEY`
4. Value: paste your API key (`sk-ant-...`)
5. Click **Save**
6. Go to **Deploys** → click **Trigger deploy** → **Deploy site**

### Step 5 — Share your link!
Your app is live at something like: `https://concalliq-abc123.netlify.app`
You can set a custom domain in **Domain management**.

---

## Cost estimate
- Netlify hosting: **Free** (starter plan is more than enough)
- Per analysis: ~₹1-3 (billed to your Anthropic account)
- Custom domain: ~₹800/year (optional)

---

## Troubleshooting
- **"Analysis failed"** → Check your API key is correctly set in Netlify Environment Variables
- **Build fails** → Make sure all files are in the right folders as shown above
- **Blank page** → Check browser console (F12) for errors
