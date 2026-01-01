# Deployment Guide for Railway

## Quick Deploy to Railway

### Method 1: Using Railway CLI

1. Install Railway CLI:

```bash
npm install -g @railway/cli
```

2. Login to Railway:

```bash
railway login
```

3. Initialize project:

```bash
railway init
```

4. Deploy:

```bash
railway up
```

### Method 2: Using GitHub (Recommended)

1. Push your code to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. Go to [Railway.app](https://railway.app)
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Select your repository
6. Railway will auto-detect and deploy

### Important Notes for Railway Deployment

⚠️ **Railway में Python, C++, और Java की compilers pre-installed नहीं हैं**

इस project को Railway पर deploy करने के लिए आपको:

- Nixpacks buildpack का use करना होगा
- या फिर Python/C++/Java compilers install करने वाली script add करनी होगी

### Alternative: Deploy Backend Only

अगर आप सिर्फ frontend को host करना चाहते हैं और local machine पर code run करना चाहते हैं, तो:

1. Backend को locally run करें
2. Frontend को Vercel/Netlify पर deploy करें
3. API URL को update करें

### Environment Variables

Railway पर deployment के बाद कोई extra environment variables की जरूरत नहीं है। Port automatically set हो जाएगा।

## Testing Deployment

npm warning के बारे में चिंता न करें। यह सिर्फ एक informational message है जो बताता है कि future में `--omit=dev` use करें।

अगर फिर भी warning आए तो:

```bash
npm install --omit=dev
```

या deploy command में:

```bash
npm ci --omit=dev
```
