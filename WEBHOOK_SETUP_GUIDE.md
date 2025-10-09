# 🔗 Webhook Configuration Guide

## What is a Webhook?

A webhook tells Telegram where to send updates (messages, photos, commands) from your bot. Without it, your bot won't receive any messages!

---

## ⚠️ Important: Webhook Requirements

1. **Must be HTTPS** (not HTTP)
2. **Must be publicly accessible** (not localhost)
3. **Must have valid SSL certificate**
4. **Port must be 443, 80, 88, or 8443**

**This means you MUST deploy to production first!**

---

## 🚀 Quick Setup (3 Steps)

### **Step 1: Deploy Your App**

Choose one of these hosting options:

#### **Option A: Vercel (Easiest & Free)**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy from your project directory
cd /home/code/thepiyushlabs
vercel --prod
```

After deployment, Vercel will give you a URL like:
```
https://thepiyushlabs.vercel.app
```

#### **Option B: Railway (Easy & Free)**
1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Connect your repo
5. Railway will auto-deploy

#### **Option C: Your Own Server**
```bash
# Build the app
bun run build

# Start on port 443 with SSL
bun run start
```

---

### **Step 2: Set Environment Variables**

In your hosting platform, add these environment variables:

```env
DATABASE_URL=postgresql://sandbox:2WfeB5GtD1Amywj9msqMaKr5@localhost:5432/thepiyushlabs
JWT_SECRET=your-super-secret-jwt-key-change-in-production
TELEGRAM_BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
GOOGLE_API_KEY=YOUR_GOOGLE_API_KEY
NEXT_PUBLIC_API_URL=https://your-domain.com/api
```

**⚠️ Update `DATABASE_URL` to your production database!**

---

### **Step 3: Configure Webhook**

Once deployed, use ONE of these methods:

#### **Method 1: Admin Dashboard (Recommended)**

1. Visit: `https://your-domain.com/admin`
2. Find the **Webhook Configuration** section
3. The URL should already be filled in:
   ```
   https://your-domain.com/api/webhook/telegram
   ```
4. Click **"Set Webhook"** button
5. Wait 2-3 seconds
6. Click **"Refresh"** button
7. Status should change to **"Active"** ✅

#### **Method 2: Using cURL**

```bash
# Replace YOUR_DOMAIN with your actual domain
curl -X POST https://YOUR_DOMAIN.com/api/admin/webhook \
  -H "Content-Type: application/json" \
  -d '{"webhookUrl": "https://YOUR_DOMAIN.com/api/webhook/telegram"}'
```

#### **Method 3: Direct Telegram API**

```bash
# Replace YOUR_DOMAIN with your actual domain
curl -X POST "https://api.telegram.org/botYOUR_TELEGRAM_BOT_TOKEN/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://YOUR_DOMAIN.com/api/webhook/telegram"}'
```

---

## ✅ Verify Webhook is Working

### **Check Webhook Status:**

```bash
curl https://api.telegram.org/botYOUR_TELEGRAM_BOT_TOKEN/getWebhookInfo
```

**Expected Response:**
```json
{
  "ok": true,
  "result": {
    "url": "https://your-domain.com/api/webhook/telegram",
    "has_custom_certificate": false,
    "pending_update_count": 0,
    "max_connections": 40
  }
}
```

### **Test the Bot:**

1. Open Telegram
2. Search for `@ThePiyushLabsbot`
3. Send `/start`
4. You should get a welcome message ✅

---

## 🐛 Troubleshooting

### **Problem: Webhook not setting**

**Check 1: Is your URL HTTPS?**
```bash
# ❌ Wrong
http://your-domain.com/api/webhook/telegram

# ✅ Correct
https://your-domain.com/api/webhook/telegram
```

**Check 2: Is your server running?**
```bash
curl https://your-domain.com/api/webhook/telegram
# Should return: {"ok":true}
```

**Check 3: Check SSL certificate**
```bash
curl -v https://your-domain.com
# Should show valid SSL certificate
```

---

### **Problem: Bot not responding**

**Check 1: Webhook is set**
```bash
curl https://api.telegram.org/botYOUR_TELEGRAM_BOT_TOKEN/getWebhookInfo
```

**Check 2: Check server logs**
```bash
# If using Vercel
vercel logs

# If using Railway
railway logs

# If using PM2
pm2 logs
```

**Check 3: Test webhook endpoint**
```bash
curl -X POST https://your-domain.com/api/webhook/telegram \
  -H "Content-Type: application/json" \
  -d '{"message":{"text":"test"}}'
```

---

### **Problem: Database connection error**

**Solution:** Update `DATABASE_URL` in production environment variables to point to your production database.

**For Vercel:**
```bash
vercel env add DATABASE_URL
# Paste your production database URL
```

**For Railway:**
1. Go to your project
2. Click "Variables"
3. Add `DATABASE_URL` with production value

---

## 🔄 Switching from Development to Production

### **Current Setup (Development):**
- Bot uses polling (checking for updates)
- Works on localhost
- No webhook needed

### **Production Setup:**
- Bot uses webhook (Telegram pushes updates)
- Requires HTTPS
- Requires public URL

### **To Switch:**

1. **Stop development bot** (if running)
2. **Deploy to production**
3. **Set webhook** (using methods above)
4. **Test bot** on Telegram

---

## 📊 Webhook vs Polling

| Feature | Webhook (Production) | Polling (Development) |
|---------|---------------------|----------------------|
| Speed | ⚡ Instant | 🐌 Delayed |
| Server Load | ✅ Low | ❌ High |
| Requires HTTPS | ✅ Yes | ❌ No |
| Works on localhost | ❌ No | ✅ Yes |
| Recommended for | Production | Development |

---

## 🎯 Production Checklist

Before going live, make sure:

- [ ] App deployed to production
- [ ] HTTPS enabled
- [ ] Environment variables set
- [ ] Database accessible
- [ ] Webhook configured
- [ ] Bot responding to `/start`
- [ ] Photo upload working
- [ ] Caption generation working
- [ ] Video generation working
- [ ] Background worker running

---

## 🚀 Start Background Worker

Don't forget to start the background worker for video processing!

### **Using PM2 (Recommended):**
```bash
# Install PM2
npm i -g pm2

# Start worker
pm2 start "bun run worker" --name thepiyushlabs-worker

# Save configuration
pm2 save

# Auto-restart on reboot
pm2 startup
```

### **Using systemd (Linux):**
```bash
# Create service file
sudo nano /etc/systemd/system/thepiyushlabs-worker.service

# Add:
[Unit]
Description=ThePiyushLabs Video Worker
After=network.target

[Service]
Type=simple
User=your-user
WorkingDirectory=/path/to/thepiyushlabs
ExecStart=/usr/bin/bun run worker
Restart=always

[Install]
WantedBy=multi-user.target

# Enable and start
sudo systemctl enable thepiyushlabs-worker
sudo systemctl start thepiyushlabs-worker
```

---

## 📞 Need Help?

### **Common Issues:**

1. **"Webhook not set"** → Deploy to production first
2. **"Bot not responding"** → Check webhook status
3. **"SSL error"** → Use proper hosting (Vercel/Railway)
4. **"Database error"** → Update DATABASE_URL

### **Resources:**

- Telegram Bot API: https://core.telegram.org/bots/api
- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app

### **Contact:**

- Email: thatsocialmediamarketer@gmail.com
- Bot: @ThePiyushLabsbot

---

## ✨ Summary

1. **Deploy** → Choose Vercel, Railway, or your server
2. **Configure** → Set environment variables
3. **Webhook** → Use admin dashboard or cURL
4. **Test** → Send `/start` to bot
5. **Launch** → Start accepting photos! 🎬

**Your bot will be live and ready to transform photos into videos!** 🚀

---

**Made with ❤️ for ThePiyushLabs**
