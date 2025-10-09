# 🗄️ Run Database Migrations on Railway - SIMPLE METHOD

## ✅ Your App is Deployed!
**URL:** https://thepiyushlabs-production.up.railway.app

Now we need to create the database tables.

---

## 🚀 Method 1: Using Railway Dashboard (EASIEST!)

### Step 1: Open Railway Dashboard
1. Go to: https://railway.app
2. Click on your **thepiyushlabs** project
3. Click on your **web service** (the one with your app)

### Step 2: Go to Settings
1. Click on **"Settings"** tab at the top
2. Scroll down to find **"Deploy"** section

### Step 3: Add One-Time Command
1. Look for **"Custom Start Command"** or **"Run Command"**
2. Temporarily change it to:
   ```
   bun run db:push
   ```
3. Click **"Deploy"** or **"Redeploy"**
4. Wait for it to complete (1-2 minutes)
5. Change it back to:
   ```
   bun run start
   ```
6. Deploy again

---

## 🎯 Method 2: Using Railway's One-Click Deploy

### In Railway Dashboard:
1. Click on your **PostgreSQL** service
2. Click **"Connect"** tab
3. Copy the **"Postgres Connection URL"**
4. Go back to your **web service**
5. Click **"Variables"** tab
6. Verify `DATABASE_URL` is set to: `${{Postgres.DATABASE_URL}}`

### Then run this command locally:
```bash
# Set the DATABASE_URL from Railway
export DATABASE_URL="your-railway-postgres-url-here"

# Run migrations
cd /home/code/thepiyushlabs
bun run db:push
```

---

## 🔧 Method 3: Add to Build Command (AUTOMATIC!)

This will run migrations on every deploy automatically:

### In Railway Dashboard:
1. Go to your **web service**
2. Click **"Settings"** tab
3. Find **"Build Command"**
4. Change from:
   ```
   bun run build
   ```
   To:
   ```
   bun run db:push && bun run build
   ```
5. Click **"Save"**
6. Click **"Redeploy"** at the top

This will:
- Run migrations first
- Then build your app
- Deploy everything

---

## ✅ Verify It Worked

After running migrations:

### Check in Railway:
1. Click on **PostgreSQL** service
2. Click **"Data"** tab
3. You should now see **7 tables**:
   - ✅ users
   - ✅ videos
   - ✅ processing_queue
   - ✅ usage_analytics
   - ✅ api_keys
   - ✅ subscriptions
   - ✅ contact_messages

### Check Your Admin Dashboard:
1. Go to: https://thepiyushlabs-production.up.railway.app/admin
2. Database should show: **"PostgreSQL - 7 tables created"** ✅

---

## 🎉 After Migrations Complete

Once you see the 7 tables in Railway:

### 1. Update Webhook URL
In your admin dashboard, change webhook URL to:
```
https://thepiyushlabs-production.up.railway.app/api/webhook/telegram
```
Click **"Set Webhook"** → **"Refresh"**

### 2. Test Your Bot
1. Open Telegram
2. Search: **@ThePiyushLabsbot**
3. Send: `/start`
4. You should get a welcome message! 🎉

---

## 🚨 Troubleshooting

### "No tables showing in Railway"
- Migrations haven't run yet
- Use Method 3 (automatic) - it's the easiest!

### "Build failed"
- Check Railway logs
- Make sure `DATABASE_URL` is set correctly

### "Webhook not working"
- Make sure migrations completed
- Update webhook URL in admin dashboard
- Click "Refresh" to verify

---

## 📝 Quick Summary

**Recommended: Use Method 3 (Automatic)**

1. Go to Railway → Your service → Settings
2. Change Build Command to: `bun run db:push && bun run build`
3. Save and Redeploy
4. Wait 2-3 minutes
5. Check PostgreSQL → Data tab → Should see 7 tables ✅
6. Update webhook URL in admin dashboard
7. Test bot on Telegram 🎉

---

**Your ThePiyushLabs platform will be fully live!** 🚀
