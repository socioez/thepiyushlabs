# 🚂 Deploy ThePiyushLabs on Railway

## Why Railway?
- ✅ **Free tier** with $5 credit/month
- ✅ **Automatic HTTPS** with SSL certificate
- ✅ **PostgreSQL database** included
- ✅ **Easy deployment** from GitHub
- ✅ **Environment variables** management
- ✅ **Automatic deployments** on git push

---

## 🚀 Step-by-Step Deployment

### **Step 1: Prepare Your Code**

First, let's make sure your code is ready for Railway:

```bash
cd /home/code/thepiyushlabs

# Create a start script for Railway
cat > railway.json << 'RAILWAY_EOF'
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "bun run start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
RAILWAY_EOF
```

---

### **Step 2: Push to GitHub**

Railway deploys from GitHub, so let's push your code:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ThePiyushLabs platform"

# Create a new repository on GitHub
# Then push to it:
git remote add origin https://github.com/YOUR_USERNAME/thepiyushlabs.git
git branch -M main
git push -u origin main
```

---

### **Step 3: Deploy on Railway**

#### **3.1: Sign Up**
1. Go to https://railway.app
2. Click **"Start a New Project"**
3. Sign up with GitHub (recommended)

#### **3.2: Create New Project**
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your `thepiyushlabs` repository
4. Railway will automatically detect it's a Next.js app

#### **3.3: Add PostgreSQL Database**
1. In your project, click **"New"**
2. Select **"Database"**
3. Choose **"PostgreSQL"**
4. Railway will create a database and provide connection URL

---

### **Step 4: Configure Environment Variables**

In Railway, go to your project → **Variables** tab:

#### **Add these variables:**

```env
# Database (Railway provides this automatically)
DATABASE_URL=${{Postgres.DATABASE_URL}}

# JWT Secret (generate a random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-to-random-string

# Telegram Bot
TELEGRAM_BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN

# OpenAI API
OPENAI_API_KEY=YOUR_OPENAI_API_KEY

# Google AI
GOOGLE_API_KEY=YOUR_GOOGLE_API_KEY

# Next.js Public URL (Railway provides this)
NEXT_PUBLIC_API_URL=https://${{RAILWAY_PUBLIC_DOMAIN}}/api
```

**Note:** Railway automatically provides `DATABASE_URL` from your PostgreSQL service.

---

### **Step 5: Deploy!**

1. Railway will automatically build and deploy
2. Wait 2-3 minutes for deployment
3. You'll get a URL like: `https://thepiyushlabs-production.up.railway.app`

---

### **Step 6: Run Database Migrations**

After deployment, you need to set up the database:

#### **Option A: Using Railway CLI**

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Link to your project
railway link

# Run migrations
railway run bun run db:push
```

#### **Option B: Using Railway Dashboard**

1. Go to your project
2. Click on your service
3. Go to **"Settings"** → **"Deploy"**
4. Add a **"Build Command"**:
   ```
   bun run db:push && bun run build
   ```

---

### **Step 7: Configure Webhook**

Once deployed, configure the Telegram webhook:

#### **Get Your Railway URL:**
```
https://thepiyushlabs-production.up.railway.app
```

#### **Method 1: Using Admin Dashboard**
1. Visit: `https://thepiyushlabs-production.up.railway.app/admin`
2. The webhook URL should be:
   ```
   https://thepiyushlabs-production.up.railway.app/api/webhook/telegram
   ```
3. Click **"Set Webhook"**
4. Click **"Refresh"** to verify

#### **Method 2: Using cURL**
```bash
curl -X POST https://thepiyushlabs-production.up.railway.app/api/admin/webhook \
  -H "Content-Type: application/json" \
  -d '{"webhookUrl": "https://thepiyushlabs-production.up.railway.app/api/webhook/telegram"}'
```

---

### **Step 8: Deploy Background Worker**

The background worker needs to run separately:

#### **Option A: Create a Worker Service**

1. In Railway, click **"New"** → **"Empty Service"**
2. Name it `thepiyushlabs-worker`
3. Connect to same GitHub repo
4. In **Settings** → **"Start Command"**, set:
   ```
   bun run worker
   ```
5. Add same environment variables
6. Deploy!

#### **Option B: Use Railway Cron Jobs**

1. Go to your service
2. Click **"Settings"** → **"Cron Jobs"**
3. Add a cron job:
   ```
   Schedule: */5 * * * * (every 5 minutes)
   Command: bun run worker
   ```

---

## ✅ Verify Deployment

### **1. Check Website**
Visit: `https://your-railway-url.up.railway.app`

Should see your homepage ✅

### **2. Check Admin Dashboard**
Visit: `https://your-railway-url.up.railway.app/admin`

Should see:
- ✅ Database: PostgreSQL
- ✅ Telegram Bot: Active
- ✅ API Endpoints: 8 ready
- ✅ Webhook Status: Active

### **3. Test Bot**
1. Open Telegram
2. Search `@ThePiyushLabsbot`
3. Send `/start`
4. Should get welcome message ✅

### **4. Test Photo Upload**
1. Send a product photo
2. Bot should generate caption
3. Bot should create video
4. You receive the video ✅

---

## 📊 Railway Dashboard Overview

### **Services You'll Have:**

1. **thepiyushlabs** (main app)
   - Next.js application
   - API endpoints
   - Webhook handler

2. **postgres** (database)
   - PostgreSQL database
   - Automatically managed

3. **thepiyushlabs-worker** (optional)
   - Background video processor
   - Queue management

---

## 💰 Railway Pricing

### **Free Tier:**
- $5 credit/month
- ~500 hours of usage
- Perfect for testing and small projects

### **Hobby Plan ($5/month):**
- $5 credit + $5 usage
- More resources
- Custom domains

### **Pro Plan ($20/month):**
- $20 credit + usage
- Priority support
- Team features

---

## 🔧 Useful Railway Commands

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Link to project
railway link

# View logs
railway logs

# Run command in Railway environment
railway run <command>

# Open project in browser
railway open

# Deploy manually
railway up
```

---

## 🐛 Troubleshooting

### **Build Failed?**

**Check build logs:**
1. Go to Railway dashboard
2. Click on your service
3. Go to **"Deployments"**
4. Click on failed deployment
5. Check logs

**Common issues:**
- Missing dependencies → Check `package.json`
- Build command failed → Check `railway.json`
- Environment variables missing → Add in Variables tab

---

### **Database Connection Error?**

**Check DATABASE_URL:**
1. Go to Variables tab
2. Verify `DATABASE_URL` is set
3. Should be: `${{Postgres.DATABASE_URL}}`

**Run migrations:**
```bash
railway run bun run db:push
```

---

### **Webhook Not Working?**

**Check webhook status:**
```bash
curl https://api.telegram.org/botYOUR_TELEGRAM_BOT_TOKEN/getWebhookInfo
```

**Reconfigure webhook:**
1. Visit admin dashboard
2. Click "Delete Webhook"
3. Click "Set Webhook"
4. Click "Refresh"

---

### **Worker Not Processing?**

**Check worker logs:**
```bash
railway logs --service thepiyushlabs-worker
```

**Restart worker:**
1. Go to Railway dashboard
2. Click on worker service
3. Click **"Restart"**

---

## 🎯 Post-Deployment Checklist

- [ ] Website accessible via Railway URL
- [ ] Admin dashboard working
- [ ] Database connected and migrated
- [ ] Environment variables set
- [ ] Webhook configured and active
- [ ] Bot responding to `/start`
- [ ] Photo upload working
- [ ] Caption generation working
- [ ] Video generation working
- [ ] Worker processing queue

---

## 🚀 Custom Domain (Optional)

### **Add Your Own Domain:**

1. Go to Railway dashboard
2. Click on your service
3. Go to **"Settings"** → **"Domains"**
4. Click **"Add Domain"**
5. Enter your domain: `thepiyushlabs.com`
6. Add DNS records as shown
7. Wait for DNS propagation (5-30 minutes)

### **Update Webhook:**
After adding custom domain, update webhook URL:
```
https://thepiyushlabs.com/api/webhook/telegram
```

---

## 📞 Need Help?

### **Railway Resources:**
- Documentation: https://docs.railway.app
- Discord: https://discord.gg/railway
- Status: https://status.railway.app

### **Your Resources:**
- Email: thatsocialmediamarketer@gmail.com
- Bot: @ThePiyushLabsbot

---

## ✨ Summary

1. **Push code to GitHub**
2. **Create Railway project**
3. **Add PostgreSQL database**
4. **Set environment variables**
5. **Deploy automatically**
6. **Run database migrations**
7. **Configure webhook**
8. **Deploy worker service**
9. **Test everything**
10. **Go live!** 🎉

---

**Your ThePiyushLabs platform will be live on Railway in ~10 minutes!** 🚀

**Made with ❤️ for ThePiyushLabs**
