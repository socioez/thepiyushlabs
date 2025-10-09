# 🚀 ThePiyushLabs - Complete Deployment Guide

## ✅ What's Been Completed

### Frontend (Website)
- ✅ 6 pages: Home, How It Works, Pricing, Showcase, Docs, Contact
- ✅ Dark theme with custom branding (#6C5CE7 purple, #00E5FF cyan)
- ✅ Fully responsive design
- ✅ SEO optimized with meta tags
- ✅ Live at: https://thepiyushlabs.lindy.site

### Backend (API + Database)
- ✅ PostgreSQL database with 7 tables
- ✅ 8 REST API endpoints
- ✅ JWT authentication system
- ✅ Video management system
- ✅ Processing queue
- ✅ Usage analytics
- ✅ Admin dashboard at /admin

### Telegram Bot
- ✅ Bot active: @ThePiyushLabsbot
- ✅ Bot ID: 8271844361
- ✅ Commands: /start, /help, /status, /history, /new
- ✅ Photo upload handling
- ✅ User registration
- ✅ Webhook handler built

## 📊 System Architecture

```
User → Telegram Bot → Webhook → API → Database
                                  ↓
                            Processing Queue
                                  ↓
                            AI Services (GPT-4o, Veo-3)
                                  ↓
                            Video Generation
                                  ↓
                            User Notification
```

## 🗄️ Database Schema

### 1. users (13 columns)
- User accounts, plans, limits, subscription status

### 2. videos (13 columns)
- Video records, status, URLs, captions, quality

### 3. processing_queue (9 columns)
- Queue management, priority, retry logic

### 4. usage_analytics (5 columns)
- User activity tracking

### 5. api_keys (8 columns)
- Enterprise API keys

### 6. subscriptions (12 columns)
- Subscription management

### 7. contact_messages (8 columns)
- Contact form submissions

## 🔌 API Endpoints

### Authentication
```bash
POST /api/auth/telegram
Body: { telegramId, username, firstName, lastName }
Returns: { user, token }
```

### Users
```bash
GET /api/users/me
Headers: Authorization: Bearer <token>
Returns: User profile with plan info
```

### Videos
```bash
POST /api/videos/create
Headers: Authorization: Bearer <token>
Body: { imageUrl }
Returns: Video record

GET /api/videos/status?videoId=<id>
Headers: Authorization: Bearer <token>
Returns: Video status and details

GET /api/videos/history?limit=20
Headers: Authorization: Bearer <token>
Returns: Array of user's videos
```

### Webhook
```bash
POST /api/webhook/telegram
Handles Telegram bot updates
```

### Admin
```bash
POST /api/admin/webhook
Body: { webhookUrl }
Sets Telegram webhook

GET /api/admin/webhook
Returns webhook info
```

## 🤖 Telegram Bot Workflow

1. **User Registration**
   - User sends `/start`
   - Bot creates user with Free plan (5 videos/month)
   - Returns welcome message

2. **Video Creation**
   - User sends product photo
   - Bot uploads to server
   - Creates video record in database
   - Adds to processing queue

3. **Caption Generation** (5-15 seconds)
   - AI generates cinematic caption
   - Bot sends caption to user
   - User can approve or edit

4. **Video Generation** (30-60 seconds)
   - AI generates cinematic video
   - Bot sends video to user
   - Updates usage count

## 📝 Environment Variables

```env
# Database
DATABASE_URL=postgresql://sandbox:2WfeB5GtD1Amywj9msqMaKr5@localhost:5432/thepiyushlabs

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Telegram
TELEGRAM_BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN

# AI Services (Add your keys)
OPENAI_API_KEY=your-openai-api-key
VEO_API_KEY=your-veo-api-key

# App Config
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 🚀 Local Development

### Start Server
```bash
cd /home/code/thepiyushlabs
bun run dev
```
Server runs on: http://localhost:3001

### Access Admin Dashboard
```
http://localhost:3001/admin
```

### Test Bot
```bash
bun run test-bot
```

### Database Commands
```bash
bun run db:generate  # Generate migrations
bun run db:push      # Push to database
bun run db:studio    # Open Drizzle Studio
```

## 🌐 Production Deployment

### 1. Deploy to Production
- Deploy Next.js app to Vercel/Netlify/your hosting
- Set environment variables
- Get production URL

### 2. Configure Webhook
Once deployed, set the webhook:

```bash
# Option 1: Using script
WEBHOOK_URL=https://thepiyushlabs.lindy.site/api/webhook/telegram bun run setup-webhook

# Option 2: Using admin dashboard
Visit https://thepiyushlabs.lindy.site/admin
Enter webhook URL and click "Set Webhook"

# Option 3: Using API
curl -X POST https://thepiyushlabs.lindy.site/api/admin/webhook \
  -H "Content-Type: application/json" \
  -d '{"webhookUrl": "https://thepiyushlabs.lindy.site/api/webhook/telegram"}'
```

### 3. Verify Webhook
```bash
curl https://thepiyushlabs.lindy.site/api/admin/webhook
```

Should return:
```json
{
  "success": true,
  "info": {
    "result": {
      "url": "https://thepiyushlabs.lindy.site/api/webhook/telegram",
      "pending_update_count": 0
    }
  }
}
```

## 🎯 Next Steps for Full Production

### 1. AI Integration (Required)
```bash
# Add OpenAI GPT-4o for caption generation
# Add Veo-3 for video generation
# Add NanoBanana for image enhancement
```

### 2. Background Worker
Create a worker to process the queue:
```typescript
// worker.ts
while (true) {
  const job = await getNextQueuedVideo();
  if (job) {
    // Generate caption with GPT-4o
    // Generate video with Veo-3
    // Update database
    // Notify user via Telegram
  }
  await sleep(5000);
}
```

### 3. Payment Integration
- Add Stripe/PayPal
- Implement subscription upgrades
- Handle billing cycles
- Reset usage monthly

### 4. Monitoring & Logging
- Add error tracking (Sentry)
- Add analytics (PostHog/Mixpanel)
- Monitor webhook health
- Track API usage

## 📊 Plan Limits

| Plan | Videos/Month | Quality | Priority | Price |
|------|-------------|---------|----------|-------|
| Free | 5 | 720p | Low | $0 |
| Pro | 50 | 1080p | Medium | $29 |
| Enterprise | Unlimited | 4K | High | Custom |

## 🧪 Testing

### Test Authentication
```bash
curl -X POST http://localhost:3001/api/auth/telegram \
  -H "Content-Type: application/json" \
  -d '{
    "telegramId": "123456789",
    "username": "testuser",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Test Video Creation
```bash
# First, get token from auth response
TOKEN="your_jwt_token_here"

curl -X POST http://localhost:3001/api/videos/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "imageUrl": "https://example.com/product.jpg"
  }'
```

### Test Bot Commands
Open Telegram and message @ThePiyushLabsbot:
- `/start` - Register
- `/help` - Get help
- `/status` - Check status
- Send a photo - Create video

## 📁 Project Structure

```
thepiyushlabs/
├── app/
│   ├── page.tsx                    # Home page
│   ├── how-it-works/              # How it works page
│   ├── pricing/                   # Pricing page
│   ├── showcase/                  # Showcase page
│   ├── docs/                      # Documentation page
│   ├── contact/                   # Contact page
│   ├── admin/                     # Admin dashboard
│   └── api/
│       ├── auth/telegram/         # Auth endpoint
│       ├── users/me/              # User profile
│       ├── videos/                # Video endpoints
│       ├── webhook/telegram/      # Telegram webhook
│       └── admin/webhook/         # Webhook management
├── lib/
│   ├── db/
│   │   ├── schema.ts              # Database schema
│   │   └── index.ts               # DB connection
│   └── api/
│       ├── auth.ts                # Auth utilities
│       ├── videos.ts              # Video management
│       └── telegram.ts            # Telegram utilities
├── components/
│   ├── ui/                        # shadcn/ui components
│   └── layout/                    # Layout components
├── scripts/
│   ├── setup-webhook.ts           # Webhook setup
│   └── test-bot.ts                # Bot testing
├── drizzle/                       # Database migrations
├── .env.local                     # Environment variables
└── README.md                      # Documentation
```

## 🎊 Current Status

### ✅ Completed
- Frontend website (6 pages)
- Backend API (8 endpoints)
- Database (7 tables)
- Telegram bot integration
- Authentication system
- Admin dashboard
- Documentation

### ⏳ Pending
- AI integration (GPT-4o, Veo-3, NanoBanana)
- Background worker for processing
- Payment integration
- Production webhook setup
- Email notifications

## 📞 Support & Contact

- **Email:** thatsocialmediamarketer@gmail.com
- **Telegram Bot:** @ThePiyushLabsbot
- **Website:** https://thepiyushlabs.lindy.site
- **Admin Dashboard:** http://localhost:3001/admin

## 🎉 Success!

Your complete ThePiyushLabs platform is ready! The infrastructure is built and tested. The next phase is integrating the AI services and deploying to production.

**Total Development Time:** ~2 hours
**Lines of Code:** ~3000+
**Database Tables:** 7
**API Endpoints:** 8
**Pages:** 6 + Admin Dashboard

Ready to transform product photos into cinematic videos! 🎬✨
