# 🗄️ Run Database Migrations on Railway

## Method 1: Using Railway CLI (Recommended)

### Step 1: Install Railway CLI
```bash
npm install -g @railway/cli
```

### Step 2: Login to Railway
```bash
railway login
```
This will open a browser window to authenticate.

### Step 3: Link to Your Project
```bash
cd /home/code/thepiyushlabs
railway link
```
Select your project: `thepiyushlabs-production`

### Step 4: Run Migrations
```bash
railway run bun run db:push
```

This will:
- Connect to your Railway PostgreSQL database
- Create all 7 tables (users, videos, processing_queue, etc.)
- Set up the schema

---

## Method 2: Using Railway Dashboard (Easier!)

### Step 1: Go to Railway Dashboard
1. Open: https://railway.app/project/your-project-id
2. Click on your **web service** (thepiyushlabs)

### Step 2: Open Shell
1. Click on **"Settings"** tab
2. Scroll down to **"Service"** section
3. Click **"Open Shell"** or **"Deploy Logs"**

### Step 3: Run Migration Command
In the shell, run:
```bash
bun run db:push
```

---

## Method 3: Add to Build Command (Automatic)

### Update Railway Settings:
1. Go to your service → **"Settings"**
2. Find **"Build Command"**
3. Change to:
   ```
   bun run db:push && bun run build
   ```
4. Click **"Save"**
5. Redeploy

This will run migrations automatically on every deploy!

---

## Verify Migrations Worked

After running migrations, check:

### 1. Check Railway Logs
```bash
railway logs
```

You should see:
```
✓ Pushing schema to database
✓ Tables created successfully
```

### 2. Check Database
In Railway dashboard:
1. Click on **PostgreSQL** service
2. Click **"Data"** tab
3. You should see 7 tables:
   - users
   - videos
   - processing_queue
   - usage_analytics
   - api_keys
   - subscriptions
   - contact_messages

---

## Quick Command Reference

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link project
cd /home/code/thepiyushlabs
railway link

# Run migrations
railway run bun run db:push

# View logs
railway logs

# Open dashboard
railway open
```

---

## After Migrations Complete

Once migrations are done, your app is ready! 🎉

### Next Steps:
1. ✅ Visit: https://thepiyushlabs-production.up.railway.app
2. ✅ Check admin: https://thepiyushlabs-production.up.railway.app/admin
3. ✅ Configure webhook (update URL in admin dashboard)
4. ✅ Test bot: @ThePiyushLabsbot

---

**Your ThePiyushLabs platform is almost live!** 🚀
