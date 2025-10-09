# 🚂 Railway Deployment - Quick Start Guide

## 🚀 Deploy in 5 Minutes!

### **Step 1: Sign Up on Railway**
1. Go to https://railway.app
2. Click **"Login"** or **"Start a New Project"**
3. Sign up with **GitHub** (recommended)

---

### **Step 2: Create New Project**
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. If first time:
   - Click **"Configure GitHub App"**
   - Give Railway access to your repositories
4. Choose your `thepiyushlabs` repository
5. Railway will automatically start deploying!

---

### **Step 3: Add PostgreSQL Database**
1. In your project dashboard, click **"New"**
2. Select **"Database"**
3. Choose **"PostgreSQL"**
4. Railway creates database automatically ✅

---

### **Step 4: Set Environment Variables**

Click on your **web service** → **"Variables"** tab → Add these:

```env
DATABASE_URL=${{Postgres.DATABASE_URL}}
JWT_SECRET=change-this-to-a-random-secret-string-12345
TELEGRAM_BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
GOOGLE_API_KEY=YOUR_GOOGLE_API_KEY
NEXT_PUBLIC_API_URL=https://${{RAILWAY_PUBLIC_DOMAIN}}/api
```

**Important:** 
- `DATABASE_URL` uses Railway's automatic variable
- Change `JWT_SECRET` to a random string
- Other keys are already filled in

---

### **Step 5: Generate Public Domain**
1. Click on your web service
2. Go to **"Settings"** tab
3. Scroll to **"Networking"**
4. Click **"Generate Domain"**
5. You'll get a URL like: `thepiyushlabs-production.up.railway.app`

---

### **Step 6: Run Database Migrations**

#### **Option A: Using Railway CLI (Recommended)**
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

#### **Option B: Add to Build Command**
1. Go to your service → **"Settings"**
2. Find **"Build Command"**
3. Change to:
   ```
   bun run db:push && bun run build
   ```
4. Redeploy

---

### **Step 7: Configure Webhook**

Once deployed, get your Railway URL (e.g., `https://thepiyushlabs-production.up.railway.app`)

#### **Method 1: Admin Dashboard**
1. Visit: `https://your-railway-url.up.railway.app/admin`
2. Webhook URL should be:
   ```
   https://your-railway-url.up.railway.app/api/webhook/telegram
   ```
3. Click **"Set Webhook"**
4. Click **"Refresh"**
5. Status should show **"Active"** ✅

#### **Method 2: Using cURL**
```bash
# Replace YOUR_RAILWAY_URL with your actual URL
curl -X POST https://YOUR_RAILWAY_URL.up.railway.app/api/admin/webhook \
  -H "Content-Type: application/json" \
  -d '{"webhookUrl": "https://YOUR_RAILWAY_URL.up.railway.app/api/webhook/telegram"}'
```

---

### **Step 8: Deploy Background Worker (Optional)**

For video processing:

1. In Railway, click **"New"** → **"Empty Service"**
2. Name it: `worker`
3. Connect to same GitHub repo
4. Go to **"Settings"** → **"Start Command"**
5. Set to: `bun run worker`
6. Add same environment variables
7. Deploy!

---

## ✅ Verify Everything Works

### **1. Check Website**
Visit: `https://your-railway-url.up.railway.app`
- Should see homepage ✅

### **2. Check Admin**
Visit: `https://your-railway-url.up.railway.app/admin`
- Database: PostgreSQL ✅
- Bot: Active ✅
- Webhook: Active ✅

### **3. Test Bot**
1. Open Telegram
2. Search: `@ThePiyushLabsbot`
3. Send: `/start`
4. Should get welcome message ✅

### **4. Test Photo Upload**
1. Send a product photo
2. Bot generates caption (15-30 sec)
3. Bot creates video (30-60 sec)
4. You receive video ✅

---

## 🎯 Railway Dashboard Overview

After deployment, you'll see:

### **Services:**
- **thepiyushlabs** (web service)
  - Your Next.js app
  - Status: Active
  - URL: https://your-url.up.railway.app

- **postgres** (database)
  - PostgreSQL database
  - Status: Active
  - Automatically managed

- **worker** (optional)
  - Background video processor
  - Status: Active

---

## 💰 Railway Pricing

### **Free Tier:**
- **$5 credit/month** (free)
- ~500 hours of usage
- Perfect for testing!

### **Hobby Plan ($5/month):**
- $5 credit + $5 usage
- More resources
- Good for small projects

### **Pro Plan ($20/month):**
- $20 credit + usage
- Priority support
- Team features

---

## 🔧 Useful Railway CLI Commands

```bash
# Install CLI
npm i -g @railway/cli

# Login
railway login

# Link to project
railway link

# View logs
railway logs

# Run migrations
railway run bun run db:push

# Open dashboard
railway open

# Check status
railway status
```

---

## 🐛 Common Issues & Solutions

### **Issue: Build Failed**
**Solution:**
1. Check logs in Railway dashboard
2. Verify `package.json` has all dependencies
3. Check `railway.json` exists

### **Issue: Database Connection Error**
**Solution:**
1. Verify `DATABASE_URL` is set to `${{Postgres.DATABASE_URL}}`
2. Run migrations: `railway run bun run db:push`
3. Restart service

### **Issue: Webhook Not Working**
**Solution:**
1. Check webhook status in admin dashboard
2. Verify URL is HTTPS
3. Reconfigure webhook using admin dashboard

### **Issue: Bot Not Responding**
**Solution:**
1. Check webhook is active
2. View logs: `railway logs`
3. Verify environment variables are set

---

## 📊 Monitoring Your App

### **View Logs:**
```bash
railway logs
```

### **Check Metrics:**
1. Go to Railway dashboard
2. Click on your service
3. View **"Metrics"** tab
4. See CPU, Memory, Network usage

### **Set Up Alerts:**
1. Go to project settings
2. Add notification webhooks
3. Get alerts for deployments/errors

---

## 🎯 Post-Deployment Checklist

- [ ] Website accessible
- [ ] Admin dashboard working
- [ ] Database connected
- [ ] Environment variables set
- [ ] Webhook configured
- [ ] Bot responding to commands
- [ ] Photo upload working
- [ ] Caption generation working
- [ ] Video generation working
- [ ] Worker processing queue (if deployed)

---

## 🚀 You're Live!

Your ThePiyushLabs platform is now live on Railway! 🎉

### **Your URLs:**
- **Website:** https://your-railway-url.up.railway.app
- **Admin:** https://your-railway-url.up.railway.app/admin
- **Bot:** @ThePiyushLabsbot

### **Next Steps:**
1. Test the complete workflow
2. Share with users
3. Monitor usage and logs
4. Scale as needed!

---

## 📞 Need Help?

- **Railway Docs:** https://docs.railway.app
- **Railway Discord:** https://discord.gg/railway
- **Your Email:** thatsocialmediamarketer@gmail.com

---

**Made with ❤️ for ThePiyushLabs**
**Deployed on Railway 🚂**
