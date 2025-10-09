# ThePiyushLabs Backend Documentation

## 🚀 Overview
Complete backend system for ThePiyushLabs with PostgreSQL database, REST API, and Telegram bot integration.

## 📊 Database Schema

### Tables Created:
1. **users** - User accounts and subscription info
2. **videos** - Video generation records
3. **processing_queue** - Video processing queue management
4. **usage_analytics** - User activity tracking
5. **api_keys** - API keys for Enterprise customers
6. **subscriptions** - Subscription management
7. **contact_messages** - Contact form submissions

## 🔑 Environment Variables

```env
DATABASE_URL=postgresql://sandbox:2WfeB5GtD1Amywj9msqMaKr5@localhost:5432/thepiyushlabs
JWT_SECRET=your-super-secret-jwt-key-change-in-production
OPENAI_API_KEY=your-openai-api-key
VEO_API_KEY=your-veo-api-key
TELEGRAM_BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/telegram` - Authenticate Telegram user
  - Body: `{ telegramId, username, firstName, lastName }`
  - Returns: `{ user, token }`

### Users
- `GET /api/users/me` - Get current user profile
  - Headers: `Authorization: Bearer <token>`
  - Returns: User profile with plan and usage info

### Videos
- `POST /api/videos/create` - Create new video
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ imageUrl }`
  - Returns: Video record with status

- `GET /api/videos/status?videoId=<id>` - Get video status
  - Headers: `Authorization: Bearer <token>`
  - Returns: Video details and processing status

- `GET /api/videos/history?limit=20` - Get user's video history
  - Headers: `Authorization: Bearer <token>`
  - Returns: Array of user's videos

### Webhook
- `POST /api/webhook/telegram` - Telegram bot webhook
  - Handles all Telegram bot interactions
  - Processes commands and photo uploads

### Admin
- `POST /api/admin/webhook` - Set Telegram webhook
  - Body: `{ webhookUrl }`
- `GET /api/admin/webhook` - Get webhook info
- `DELETE /api/admin/webhook` - Delete webhook

## 🤖 Telegram Bot Commands

### User Commands:
- `/start` - Register and get welcome message
- `/help` - Show help information
- `/new` - Start creating a new video
- `/status` - Check account status and usage
- `/history` - View recent videos

### Bot Workflow:
1. User sends `/start` → Bot registers user with Free plan
2. User sends photo → Bot creates video record
3. Bot generates caption (5-15 seconds)
4. User approves or edits caption
5. Bot generates video (30-60 seconds)
6. Bot sends completed video to user

## 🛠️ Available Scripts

```bash
# Database
bun run db:generate    # Generate migrations
bun run db:push        # Push schema to database
bun run db:studio      # Open Drizzle Studio

# Telegram Bot
bun run test-bot       # Test bot connection
bun run setup-webhook  # Configure webhook

# Development
bun run dev           # Start dev server
bun run build         # Build for production
bun run start         # Start production server
```

## 🔧 Setup Instructions

### 1. Database Setup
```bash
# Database already created: thepiyushlabs
# Schema already pushed to database
```

### 2. Test Bot Connection
```bash
bun run test-bot
```

**Output:**
```
✅ Bot is active!
   Username: @ThePiyushLabsbot
   Name: ThePiyushLabsBot
   ID: 8271844361
```

### 3. Configure Webhook (Production)
When deploying to production, set the webhook:

```bash
# Option 1: Using script
WEBHOOK_URL=https://thepiyushlabs.lindy.site/api/webhook/telegram bun run setup-webhook

# Option 2: Using API
curl -X POST https://thepiyushlabs.lindy.site/api/admin/webhook \
  -H "Content-Type: application/json" \
  -d '{"webhookUrl": "https://thepiyushlabs.lindy.site/api/webhook/telegram"}'
```

### 4. Start Development Server
```bash
bun run dev
```

## 📝 Database Models

### User Model
```typescript
{
  id: number
  telegramId: string (unique)
  username?: string
  firstName?: string
  lastName?: string
  email?: string
  plan: 'free' | 'pro' | 'enterprise'
  videosUsed: number
  videosLimit: number
  subscriptionStatus: 'active' | 'cancelled' | 'expired'
  subscriptionEndsAt?: Date
  createdAt: Date
  updatedAt: Date
}
```

### Video Model
```typescript
{
  id: number
  userId: number
  telegramFileId?: string
  originalImageUrl: string
  videoUrl?: string
  caption?: string
  editedCaption?: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  quality: '720p' | '1080p' | '4k'
  metadata: object
  errorMessage?: string
  createdAt: Date
  completedAt?: Date
}
```

## 🔐 Authentication Flow

1. User interacts with Telegram bot
2. Bot sends user data to `/api/auth/telegram`
3. Backend creates/updates user record
4. Backend generates JWT token
5. Token used for subsequent API calls

## 📊 Plan Limits

| Plan | Videos/Month | Quality | Priority | Price |
|------|-------------|---------|----------|-------|
| Free | 5 | 720p | Low | $0 |
| Pro | 50 | 1080p | Medium | $29 |
| Enterprise | Unlimited | 4K | High | Custom |

## 🎯 Next Steps

### To Complete the Backend:

1. **AI Integration**
   - Integrate OpenAI GPT-4o for caption generation
   - Integrate Veo-3 for video generation
   - Add NanoBanana image enhancement

2. **Processing Queue Worker**
   - Create background worker to process queue
   - Implement retry logic for failed videos
   - Add progress tracking

3. **Payment Integration**
   - Add Stripe/PayPal for subscriptions
   - Implement plan upgrade/downgrade
   - Add usage reset on billing cycle

4. **Webhook Setup**
   - Configure webhook in production
   - Test end-to-end flow
   - Monitor webhook health

5. **Admin Dashboard**
   - Create admin panel for monitoring
   - Add user management
   - View analytics and metrics

## 🐛 Testing

### Test Authentication
```bash
curl -X POST http://localhost:3000/api/auth/telegram \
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
curl -X POST http://localhost:3000/api/videos/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "imageUrl": "https://example.com/image.jpg"
  }'
```

## 📞 Support

- Email: thatsocialmediamarketer@gmail.com
- Telegram: @ThePiyushLabsBot
- Bot ID: 8271844361

## ✅ Current Status

- ✅ Database schema created and deployed
- ✅ Authentication system implemented
- ✅ Video management API created
- ✅ Telegram webhook handler built
- ✅ Bot commands implemented
- ✅ User management system ready
- ⏳ AI integration pending
- ⏳ Webhook configuration pending (production)
- ⏳ Payment integration pending
